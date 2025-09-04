import React, { useState, useRef, useEffect } from 'react';
import { create, all } from 'mathjs';

const math = create(all);

const ScientificCalculator = () => {
  // State variables to manage calculator's state
  const [display, setDisplay] = useState('0'); // human-readable input shown on top
  const [expression, setExpression] = useState(''); // The actual expression to be evaluated
  const [isRadians, setIsRadians] = useState(false); // Angle mode: true for Rad, false for Deg
  const [isInverse, setIsInverse] = useState(false); // Toggles inverse functions (e.g., sin -> asin)
  const [lastAns, setLastAns] = useState(0); // store last answer for Ans button
  const [resultDisplay, setResultDisplay] = useState(''); // numeric result to show below input
  const [lastInputDisplay, setLastInputDisplay] = useState(''); // store last expression (human) when showing result

  // new: ref to the editable input so we can manage caret/selection
  const inputRef = useRef(null);
  // track previous display value so we can detect keyboard insertions like '('
  const prevDisplayRef = useRef('');

  // Converts the human-visible display string into an expression suitable for mathjs
  const mapDisplayToExpression = (disp) => {
    if (!disp) return '';
    let expr = String(disp);
    // common symbol replacements
    expr = expr.replace(/×/g, '*');
    // also treat the letter 'x' as multiplication when used between numbers (user may type '6x2')
    // replace only when 'x' is between digits/parenthesis
    expr = expr.replace(/(\d)x(?=\d|\(|\b)/g, '$1*');
    expr = expr.replace(/÷/g, '/');
    expr = expr.replace(/π/g, 'pi');
    // Convert square-root symbol into proper mathjs function calls.
    // Handle forms: √( ... )  -> sqrt(...)
    expr = expr.replace(/√\s*\(/g, 'sqrt(');
    // Handle √ followed by a number: √9 -> sqrt(9)
    expr = expr.replace(/√\s*(\d+(?:\.\d+)?)/g, 'sqrt($1)');
    // Handle √ followed by known tokens/identifiers like pi, e, Ans, or names: √pi -> sqrt(pi)
    expr = expr.replace(/√\s*(pi|e|Ans|[A-Za-z_]\w*)/g, 'sqrt($1)');
    // Fallback: if a bare √ remains, convert to 'sqrt(' so user can type the argument next
    expr = expr.replace(/√/g, 'sqrt(');
    // map x^y label to caret
    expr = expr.replace(/x\^y/g, '^');
    // if any leftover 'x!' sequences (from label) exist, convert to just '!' (factorial postfix)
    expr = expr.replace(/x!/g, '!');
    // map common function labels to mathjs equivalents
    // ln -> natural log (mathjs: log)
    expr = expr.replace(/\bln\(/g, 'log(');
    // log (label) treated as base-10 in this UI -> log10
    expr = expr.replace(/\blog\(/g, 'log10(');
    // EXP label -> Euler's number 'e'
    expr = expr.replace(/\bEXP\b/g, 'e');
    // inverse trig labels with superscript ⁻¹
    expr = expr.replace(/sin⁻¹\(/g, 'asin(');
    expr = expr.replace(/cos⁻¹\(/g, 'acos(');
    expr = expr.replace(/tan⁻¹\(/g, 'atan(');
    // Ans label -> Ans token
    expr = expr.replace(/\bAns\b/g, 'Ans');
    // Add explicit multiplication where implicit multiplication may occur, e.g. 2sqrt(4) -> 2*sqrt(4)
    // Insert '*' between a digit or ')' and a following '(', but avoid touching function names like log10(
    // only add '*' when the digit or ')' is not part of an identifier (no alnum char directly before)
    expr = expr.replace(/(^|[^A-Za-z0-9_])(\d|\))\(/g, '$1$2*(');
    // Insert '*' before specific tokens (pi, e, Ans, sqrt) when preceded by a digit or ')'
    expr = expr.replace(/(\d|\))(?=pi|e|Ans|sqrt)/g, '$1*');
    // Insert '*' between a token (pi,e,Ans,sqrt) and a following digit or '(' so 'e2' -> 'e*2' and 'e2(' -> 'e*2('
    // do NOT add '*' after function names like 'sqrt(' — only for constants/tokens pi,e,Ans
    expr = expr.replace(/(pi|e|Ans)(?=\d|\()/g, '$1*');
    // remove accidental stray 'x' characters that are not intended as variables (e.g. from labels)
    // If 'x' appears directly before a non-letter operator (like '!' or '^') and not as part of a word, strip it
    expr = expr.replace(/x(?=[!^])/g, '');
    // ensure percent like 50% becomes (50/100) later during eval; keep % in expression for now
    // nothing else special here; functions are typed as-is (sin(, cos(, etc.)
    // remove any accidental repeated spaces
    return expr;
  };

  // helper to set both display and expression from a human-visible string
  // caretPosAfterInsert may be a number or an object { start, end }
  const setDisplayAndExpression = (newDisplay, caretPosAfterInsert = null) => {
    const expr = mapDisplayToExpression(newDisplay === '0' ? '' : newDisplay);
    setDisplay(newDisplay === '' ? '0' : newDisplay);
    setExpression(expr);
    // remember this as previous display for future input handling
    prevDisplayRef.current = newDisplay === '' ? '0' : newDisplay;
    // restore caret if requested
    if (inputRef.current && caretPosAfterInsert !== null) {
      // set in next tick
      setTimeout(() => {
        inputRef.current.focus();
        if (typeof caretPosAfterInsert === 'number') {
          inputRef.current.setSelectionRange(caretPosAfterInsert, caretPosAfterInsert);
        } else if (typeof caretPosAfterInsert === 'object' && caretPosAfterInsert !== null) {
          const s = Number(caretPosAfterInsert.start) || 0;
          const e = Number(caretPosAfterInsert.end ?? s) || s;
          inputRef.current.setSelectionRange(s, e);
        }
      }, 0);
    }
  };

  // Insert a label at the current caret position (for display), then recompute expression
  const insertAtCursor = (labelToInsert, caretOffset = null) => {
    const input = inputRef.current;
    // fallback to state display if input not available
    const currentRaw = input ? input.value : display;
    const baseValue = currentRaw === '0' ? '' : currentRaw;

    const start = input ? (input.selectionStart ?? baseValue.length) : baseValue.length;
    const end = input ? (input.selectionEnd ?? start) : start;

    // If inserting an inverse-power token like '^(1/)' at beginning with no base,
    // prepend 'Ans' so the expression becomes 'Ans^(1/)' and is a valid exponentiation.
    let insertValue = labelToInsert;
    let caretAdjustment = 0;
    if (baseValue === '' && typeof labelToInsert === 'string' && labelToInsert.startsWith('^')) {
      insertValue = 'Ans' + labelToInsert;
      caretAdjustment = 3; // length of 'Ans'
    }

    // Special handling: if we're inserting a token that ends with '(' (functions or '(' itself),
    // insert matching ')' and place caret between them. If there's a selection, wrap it.
    if (typeof labelToInsert === 'string' && labelToInsert.endsWith('(')) {
      let newDisp;
      let caretPos;
      if (start !== end) {
        // wrap selected text: label( selected )
        newDisp = baseValue.slice(0, start) + labelToInsert + baseValue.slice(start, end) + ')' + baseValue.slice(end);
        // caret: place after the wrapped content (after the closing ')')
        caretPos = start + labelToInsert.length + (end - start) + 1;
      } else {
        // no selection: insert paired parentheses and place caret between
        insertValue = labelToInsert + ')';
        newDisp = baseValue.slice(0, start) + insertValue + baseValue.slice(end);
        caretPos = start + labelToInsert.length;
      }

      setDisplayAndExpression(newDisp, caretPos + caretAdjustment);
      return;
    }

    const newDisp = baseValue.slice(0, start) + insertValue + baseValue.slice(end);

    // determine caret position
    let caretPos;
    if (typeof caretOffset === 'number') {
      caretPos = start + caretOffset + caretAdjustment;
    } else if (typeof labelToInsert === 'string' && labelToInsert.includes('^(1/)')) {
      // place caret just after the '/' inside '^(1/)' so user types denominator next
      const slashIndex = insertValue.indexOf('/') ;
      caretPos = start + (slashIndex >= 0 ? (slashIndex + 1) : insertValue.length) + caretAdjustment;
    } else if (typeof labelToInsert === 'string' && labelToInsert.includes('^(1/')) {
      // fallback for similar patterns
      const slashIndex = insertValue.indexOf('/') ;
      caretPos = start + (slashIndex >= 0 ? (slashIndex + 1) : insertValue.length) + caretAdjustment;
    } else {
      caretPos = start + insertValue.length + caretAdjustment;
    }

    setDisplayAndExpression(newDisp, caretPos);
  };

  // Handle button clicks: use insertion helper so caret insertion works
  const handleButtonClick = (button) => {
    const { label, value, type } = button;

    if (display === 'Error') {
      setDisplay('0');
      setExpression('');
    }

    // token not needed now — we insert visible labels directly

    switch (type) {
      case 'number':
        // if we had a result showing, start a new input (clear result)
        if (resultDisplay) {
          setResultDisplay('');
          setLastInputDisplay('');
          setExpression('');
          setDisplay('0');
        }
        // append numbers or decimal point
        if (value === '.' && expression.endsWith('.')) return; // avoid multiple dots
        // insert the numeric token (value should equal label for numbers)
        insertAtCursor(value);
        break;

      case 'function':
        if (resultDisplay) {
          setResultDisplay('');
          setLastInputDisplay('');
          setExpression('');
          setDisplay('0');
        }
        // insert the function token (use the visible label so UI shows symbols like 'sin⁻¹(' or 'log(')
        insertAtCursor(button.label);
        break;

      case 'operator':
        if (resultDisplay) {
          setResultDisplay('');
          setLastInputDisplay('');
        }
        if (label === '%') {
          insertAtCursor('%');
        } else if (value === '^') {
          insertAtCursor('^');
        } else if (label === 'EXP' || value === 'e') {
          // show the label 'EXP' in the display but map to 'e' during evaluation
          insertAtCursor('EXP');
        } else if (label === 'x!' || value === '!') {
          // show 'x!' as users expect; mapDisplayToExpression will convert it to '!'
          insertAtCursor('x!');
        } else {
          // default: insert the visible label (so symbols appear in the input). If this button
          // needs a special caret offset (caretForInverse) insert the internal value with offset.
          if (button.caretForInverse) {
            insertAtCursor(button.value, button.caretForInverse);
          } else {
            insertAtCursor(button.label);
          }
        }
        break;

      case 'equals':
        try {
          let evalExpression = expression;

          // handle percent: replace occurrences like 50% -> (50/100)
          evalExpression = evalExpression.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');

          // Normalize common 'a^(1/b)' patterns into nthRoot(b,a) so users can type degree or radicand in either order
          // Match left token (number, identifier, or parenthesized expr) ^(1/ rightToken )
          const rootPattern = /(?:(\([^()]*\))|([A-Za-z_]\w*)|(\d+(?:\.\d+)?))\s*\^\(\s*1\s*\/\s*(?:(\([^()]*\))|([A-Za-z_]\w*)|(\d+(?:\.\d+)?))\s*\)/g;
          evalExpression = evalExpression.replace(rootPattern, (m, p1, p2, p3, p4, p5, p6) => {
            const left = p1 || p2 || p3;
            const right = p4 || p5 || p6;
            return `nthRoot(${right},${left})`;
          });

          // permissive fallback: convert simple a^(1/b) forms to nthRoot(b,a)
          evalExpression = evalExpression.replace(/([^\s()]+)\^\(\s*1\s*\/\s*([^\s()]+)\s*\)/g, 'nthRoot($2,$1)');

          // Cleanup: ensure no accidental '*' inserted between function names and '('
          // e.g. 'sqrt*(' -> 'sqrt(' (can happen from earlier implicit-multiplication rules)
          evalExpression = evalExpression.replace(/\b(sqrt|log10|sin|cos|tan|asin|acos|atan|exp)\*\(/g, '$1(');
          // If any 'sqrt(' from fallback was inserted without a closing ), mathjs will handle as function call.
          // Also collapse accidental repeated '(' like 'sqrt((' -> 'sqrt('
          evalExpression = evalExpression.replace(/\(\(+/g, '(');

          // create evaluation scope with trig wrappers that respect isRadians and Ans
          /* eslint-disable no-unused-vars */
          const scope = {};
          scope.Ans = lastAns;
          // provide nthRoot helper: nthRoot(a,n) => a^(1/n)
          scope.nthRoot = (a, n) => Math.pow(Number(a), 1 / Number(n));
           // provide base-10 log helper for 'log' button which inserts log10(
           scope.log10 = (x) => Math.log10(Number(x));
           scope.sin = (x) => (isRadians ? Math.sin(x) : Math.sin((x * Math.PI) / 180));
           scope.cos = (x) => (isRadians ? Math.cos(x) : Math.cos((x * Math.PI) / 180));
           scope.tan = (x) => (isRadians ? Math.tan(x) : Math.tan((x * Math.PI) / 180));
           scope.asin = (x) => {
             const v = Math.asin(x);
             return isRadians ? v : (v * 180) / Math.PI;
           };
           scope.acos = (x) => {
             const v = Math.acos(x);
             return isRadians ? v : (v * 180) / Math.PI;
           };
           scope.atan = (x) => {
             const v = Math.atan(x);
             return isRadians ? v : (v * 180) / Math.PI;
           };
          /* eslint-enable no-unused-vars */

          // evaluate using mathjs with our scope
          const result = math.evaluate(evalExpression, scope);
          // clean floating point noise
          const cleaned = isNumeric(result) ? cleanNumber(result) : result;
          // show both: save last human input for top line and result for bottom
          setLastInputDisplay(display || expression);
          setResultDisplay(cleaned);
          // update expression so user can continue with result
          setExpression(String(cleaned));
          setDisplay(String(cleaned));
          // store numeric answer for Ans
          const numeric = Number(result);
          if (isFinite(numeric)) setLastAns(numeric);
        } catch (error) {
          setDisplay('Error');
          setExpression('');
        }
        break;

      case 'clear':
        // CE - delete a single character (or selection) at the caret. If a computed result is showing, clear it entirely.
        {
          const inputEl = inputRef.current;

          // If a computed result is shown, clear result and reset input (start fresh)
          if (resultDisplay) {
            setResultDisplay('');
            setLastInputDisplay('');
            setExpression('');
            setDisplay('0');
            setTimeout(() => inputEl && inputEl.focus(), 0);
            break;
          }

          // Fallback source for current visible text
          const currentRaw = inputEl ? inputEl.value : display;
          if (!currentRaw || currentRaw === '0') {
            // nothing meaningful to delete
            setDisplay('0');
            setExpression('');
            setTimeout(() => inputEl && inputEl.focus(), 0);
            break;
          }

          if (inputEl) {
            const start = inputEl.selectionStart ?? currentRaw.length;
            const end = inputEl.selectionEnd ?? start;

            let newDisp;
            let newCaretPos = start;

            if (start !== end) {
              // delete the selected range
              newDisp = currentRaw.slice(0, start) + currentRaw.slice(end);
              newCaretPos = start;
            } else if (start > 0) {
              // delete single character before caret
              newDisp = currentRaw.slice(0, start - 1) + currentRaw.slice(end);
              newCaretPos = start - 1;
            } else {
              // caret at beginning, nothing to remove
              newDisp = currentRaw;
              newCaretPos = 0;
            }

            // normalize empty display to '0'
            if (newDisp === '') {
              setDisplay('0');
              setExpression('');
              // ensure caret ends up at start
              setTimeout(() => {
                inputEl.focus();
                inputEl.setSelectionRange(0, 0);
              }, 0);
            } else {
              // update both display and computed expression, and restore caret
              setDisplayAndExpression(newDisp, newCaretPos);
            }
          } else {
            // no input element available: simple backspace from end
            const newDisp = currentRaw.slice(0, -1);
            setDisplay(newDisp === '' ? '0' : newDisp);
            setExpression(mapDisplayToExpression(newDisp === '0' ? '' : newDisp));
            setTimeout(() => inputRef.current && inputRef.current.focus(), 0);
          }
        }
        break;

      case 'mode':
        if (value === 'Rad') setIsRadians(true);
        if (value === 'Deg') setIsRadians(false);
        if (value === 'Inv') setIsInverse((prev) => !prev);
        break;

      case 'memory':
        // memory button: when inverted this may be 'Rnd' to insert a random value
        if (value === 'Rnd') {
          const r = Math.random();
          insertAtCursor(String(r));
        } else if (value === 'Ans') {
          if (lastAns !== null) insertAtCursor(String(lastAns));
        } else {
          // fallback
          if (lastAns !== null) insertAtCursor(String(lastAns));
        }
        break;

      default:
        break;
    }
  };

  // Keyboard handlers for the editable input
  const handleInputChange = (e) => {
    const input = e.target;
    let val = input.value;
    // preserve current selection so we can restore it after normalization
    const selStart = input.selectionStart ?? val.length;
    const selEnd = input.selectionEnd ?? selStart;

    // typing should clear any previous computed result so user can start editing
    if (resultDisplay) {
      setResultDisplay('');
      setLastInputDisplay('');
    }

    // If display was '0' and user typed anything (digit, letter, symbol) then remove the leading '0'
    // but keep '0.' for decimals.
    if (display === '0' && val.length > 1) {
      if (!/^0\./.test(val)) {
        val = val.replace(/^0+/, '');
        if (val === '') val = '0';
      }
    }

    const newDisplay = val === '' ? '0' : val;

    // Special-case: detect keyboard insertion of '(' and auto-insert matching ')' with caret between
    const prev = prevDisplayRef.current || '';
    // If length increased, no selection, and the inserted char before caret is '('
    if (newDisplay.length > prev.length && selStart === selEnd) {
      const insertedIndex = selStart - 1; // index of newly inserted character
      if (insertedIndex >= 0 && newDisplay[insertedIndex] === '(') {
        // insert matching ')' after caret
        const paired = newDisplay.slice(0, selStart) + ')' + newDisplay.slice(selStart);
        // update display and place caret between the parentheses
        setDisplayAndExpression(paired, selStart);
        return;
      }
    }

    // compute an adjusted selection to account for possible trimming of leading zeros
    // simple strategy: clamp existing selection to newDisplay length
    const adjStart = Math.min(selStart, newDisplay.length);
    const adjEnd = Math.min(selEnd, newDisplay.length);

    // use unified setter that also restores caret/selection
    setDisplayAndExpression(newDisplay, { start: adjStart, end: adjEnd });
  };

  const handleInputKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleButtonClick({ type: 'equals' });
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      handleButtonClick({ type: 'clear' });
      return;
    }
    // Allow normal editing for digits, operators, backspace, delete, arrows, etc.
  };

  // Helpers to clean floating point artifacts from mathjs results
  const isNumeric = (v) => typeof v === 'number' && isFinite(v);

  const cleanNumber = (num) => {
    if (!isNumeric(num)) return String(num);
    const tol = 1e-12;
    // treat extremely small values as zero
    if (Math.abs(num) < tol) return 0;
    // if very close to integer, snap
    const roundedInt = Math.round(num);
    if (Math.abs(num - roundedInt) < tol) return roundedInt;
    // otherwise return with reasonable precision (12 significant digits)
    return Number(num.toPrecision(12));
  };

  // Function to apply conditional styling to buttons
  const getButtonClass = (type) => {
    switch (type) {
      case 'number':
        return 'bg-pink-100 hover:bg-pink-200';
      case 'function':
        return 'bg-white hover:bg-gray-100';
      case 'operator':
        return 'bg-gray-100 hover:bg-gray-200';
      case 'equals':
        return 'bg-red-500 text-white hover:bg-red-600';
      case 'clear':
        return 'bg-red-200 hover:bg-red-300';
      case 'mode':
        return 'bg-gray-200 hover:bg-gray-300';
      default:
        return 'bg-white hover:bg-gray-100';
    }
  };

  // Build dynamic button grid based on isInverse state
  const getButtonGrid = () => {
    return [
      // Row 1
      { label: 'Rad', value: 'Rad', type: 'mode' },
      { label: 'Deg', value: 'Deg', type: 'mode' },
      { label: 'x!', value: '!', type: 'operator' },
      { label: '(', value: '(', type: 'operator' },
      { label: ')', value: ')', type: 'operator' },
      { label: '%', value: '%', type: 'operator' },
      { label: 'CE', value: 'CE', type: 'clear' },
      // Row 2
      { label: 'Inv', value: 'Inv', type: 'mode' },
      { label: isInverse ? 'sin⁻¹(' : 'sin(', value: isInverse ? 'asin(' : 'sin(', type: 'function' },
      // ln -> exp when inverted
      { label: isInverse ? 'eˣ(' : 'ln(', value: isInverse ? 'exp(' : 'log(', type: 'function' },
      { label: '7', value: '7', type: 'number' },
      { label: '8', value: '8', type: 'number' },
      { label: '9', value: '9', type: 'number' },
      { label: '÷', value: '/', type: 'operator' },
      // Row 3
      { label: 'π', value: 'pi', type: 'number' },
      { label: isInverse ? 'cos⁻¹(' : 'cos(', value: isInverse ? 'acos(' : 'cos(', type: 'function' },
      // log -> 10^ when inverted
      { label: isInverse ? '10ˣ(' : 'log(', value: isInverse ? '10^(' : 'log10(', type: 'function' },
      { label: '4', value: '4', type: 'number' },
      { label: '5', value: '5', type: 'number' },
      { label: '6', value: '6', type: 'number' },
      { label: '×', value: '*', type: 'operator' },
      // Row 4
      { label: 'e', value: 'e', type: 'number' },
      { label: isInverse ? 'tan⁻¹(' : 'tan(', value: isInverse ? 'atan(' : 'tan(', type: 'function' },
      // sqrt -> square when inverted
      { label: isInverse ? 'x²' : '√(', value: isInverse ? '^2' : 'sqrt(', type: isInverse ? 'operator' : 'function' },
      { label: '1', value: '1', type: 'number' },
      { label: '2', value: '2', type: 'number' },
      { label: '3', value: '3', type: 'number' },
      { label: '-', value: '-', type: 'operator' },
      // Row 5
      { label: isInverse ? 'Rnd' : 'Ans', value: isInverse ? 'Rnd' : 'Ans', type: 'memory' },
      { label: 'EXP', value: 'e', type: 'operator' },
      // x^y -> y-root when inverted: insert '^(1/ ... )' with caret inside
      { label: isInverse ? 'ʸ√x' : 'x^y', value: isInverse ? '^(1/)' : '^', type: 'operator', caretForInverse: isInverse ? 4 : null },
      { label: '0', value: '0', type: 'number' },
      { label: '.', value: '.', type: 'number' },
      { label: '=', value: '=', type: 'equals' },
      { label: '+', value: '+', type: 'operator' },
    ];
  };

  // focus input on mount so keyboard can be used immediately
  useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
  }, []);

  return (
    <div className="w-full md:max-w-5xl mx-auto">
      <div className="bg-white w-full rounded-lg shadow-lg">
        <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Scientific Calculator</div>

        {/* Display: show expression (small) and result (large) when available */}
        <div className="p-4 bg-gray-100">
          <div className="text-sm text-gray-600 text-right mb-1 overflow-x-auto">{resultDisplay ? lastInputDisplay : ''}</div>
          <div className="bg-white w-full h-20 text-3xl md:text-4xl text-right pr-4 py-2 border rounded-md overflow-x-auto flex items-center">
            {/* replace static div with an editable input so user can type and set insertion point */}
            <input
              ref={inputRef}
              className="w-full text-right text-3xl md:text-4xl bg-transparent outline-none"
              value={resultDisplay ? String(resultDisplay) : display === '0' ? '' : display}
              placeholder={display === '0' ? '0' : ''}
              onChange={handleInputChange}
              onKeyDown={handleInputKeyDown}
              // increase line-height and add tiny vertical padding to avoid glyph clipping (e.g., 'g')
              style={{ lineHeight: '1.30', paddingTop: '0.12rem', paddingBottom: '0.12rem' }}
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="p-4">
          <div className="grid grid-cols-4 md:grid-cols-7 gap-2">
            {getButtonGrid().map((button, index) => {
              // Special styling for active mode buttons
              const isActiveRad = isRadians && button.value === 'Rad';
              const isActiveDeg = !isRadians && button.value === 'Deg';
              const activeClass = isActiveRad || isActiveDeg ? 'bg-red-200 ring-2 ring-red-400' : '';

              return (
                <button
                  key={index}
                  onClick={() => {
                    handleButtonClick(button);
                    inputRef.current && inputRef.current.focus();
                  }}
                  className={`text-base font-semibold p-2 rounded-md transition-all duration-150 ease-in-out ${getButtonClass(button.type)} ${activeClass}`}
                >
                  {button.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScientificCalculator;
