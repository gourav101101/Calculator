


// Not working


import React, { useState } from 'react';
import { create, all } from 'mathjs';


const math = create(all);

const ScientificCalculator = () => {
  // State variables to manage calculator's state
  const [display, setDisplay] = useState('0'); // human-readable input shown on top
  const [expression, setExpression] = useState(''); // The actual expression to be evaluated
  const [isRadians, setIsRadians] = useState(true); // Angle mode: true for Rad, false for Deg
  const [isInverse, setIsInverse] = useState(false); // Toggles inverse functions (e.g., sin -> asin)
  const [lastAns, setLastAns] = useState(0) // store last answer for Ans button
  const [resultDisplay, setResultDisplay] = useState('') // numeric result to show below input
  const [lastInputDisplay, setLastInputDisplay] = useState('') // store last expression (human) when showing result

  // A mapping of display labels to their corresponding evaluation values
  const buttonValueMap = {
    '÷': '/', '×': '*', 'x!': '!', '√': 'sqrt(', 'x^y': '^',
    'π': 'pi', 'e': 'e', 'Ans': 'Ans'
  };

  const handleButtonClick = (button) => {
    const { label, value, type } = button;

    if (display === 'Error') {
      setDisplay('0');
      setExpression('');
    }

    const token = buttonValueMap[label] || value;

    switch (type) {
      case 'number':
        // if we had a result showing, start a new input (clear result)
        if (resultDisplay) { setResultDisplay(''); setLastInputDisplay(''); setExpression(''); setDisplay('0'); }
        // append numbers or decimal point
        if (value === '.' && expression.endsWith('.')) return; // avoid multiple dots
        setExpression(prev => prev + token);
        setDisplay(prev => (prev === '0' ? label : prev + label));
        break;

      case 'function':
        if (resultDisplay) { setResultDisplay(''); setLastInputDisplay(''); setExpression(''); setDisplay('0'); }
        // token already includes trailing '(', e.g. 'sin('
        setExpression(prev => prev + token);
        setDisplay(prev => (prev === '0' ? label + '(' : prev + label + '('));
        break;

      case 'operator':
        if (resultDisplay) { setResultDisplay(''); setLastInputDisplay(''); }
        if (label === '%') {
          setExpression(prev => prev + '%');
          setDisplay(prev => prev + '%');
        } else {
          // ensure not to duplicate operators
          setExpression(prev => prev + token);
          setDisplay(prev => (prev === '0' ? label : prev + label));
        }
        break;

      case 'equals':
        try {
          let evalExpression = expression;

          // handle percent: replace occurrences like 50% -> (50/100)
          evalExpression = evalExpression.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');

          // create evaluation scope with degree-aware trig wrappers and Ans
          const scope = {
            Ans: lastAns,
            sinDeg: (x) => Math.sin(x * Math.PI / 180),
            cosDeg: (x) => Math.cos(x * Math.PI / 180),
            tanDeg: (x) => Math.tan(x * Math.PI / 180),
            asinDeg: (x) => Math.asin(x) * 180 / Math.PI,
            acosDeg: (x) => Math.acos(x) * 180 / Math.PI,
            atanDeg: (x) => Math.atan(x) * 180 / Math.PI,
          };

          // if in Degrees mode, rewrite trig function names to degree wrappers
          if (!isRadians) {
            evalExpression = evalExpression.replace(/\b(sin)\(/g, 'sinDeg(');
            evalExpression = evalExpression.replace(/\b(cos)\(/g, 'cosDeg(');
            evalExpression = evalExpression.replace(/\b(tan)\(/g, 'tanDeg(');
            evalExpression = evalExpression.replace(/\b(asin)\(/g, 'asinDeg(');
            evalExpression = evalExpression.replace(/\b(acos)\(/g, 'acosDeg(');
            evalExpression = evalExpression.replace(/\b(atan)\(/g, 'atanDeg(');
          }

          // evaluate using mathjs with our scope
          const result = math.evaluate(evalExpression, scope);
          // clean floating point noise
          const cleaned = isNumeric(result) ? cleanNumber(result) : result
          // show both: save last human input for top line and result for bottom
          setLastInputDisplay(display || expression)
          setResultDisplay(cleaned)
          // update expression so user can continue with result
          setExpression(String(cleaned))
          setDisplay(String(cleaned))
          // store numeric answer for Ans
          const numeric = Number(result)
          if (isFinite(numeric)) setLastAns(numeric)
         } catch (error) {
           setDisplay('Error');
           setExpression('');
         }
         break;

      case 'clear':
        // CE - clear everything (simpler and less error-prone)
        setExpression('');
        setDisplay('0');
        setResultDisplay('');
        setLastInputDisplay('');
        break;

      case 'mode':
        if (value === 'Rad') setIsRadians(true);
        if (value === 'Deg') setIsRadians(false);
        if (value === 'Inv') setIsInverse(prev => !prev);
        break;

      case 'memory':
        if (lastAns !== null) {
          const s = String(lastAns);
          setExpression(prev => prev + s);
          setDisplay(prev => (prev === '0' ? s : prev + s));
        }
        break;

      default:
        break;
    }
  };

  // Helpers to clean floating point artifacts from mathjs results
  const isNumeric = v => typeof v === 'number' && isFinite(v)

  const cleanNumber = (num) => {
    if (!isNumeric(num)) return String(num)
    const tol = 1e-12
    // treat extremely small values as zero
    if (Math.abs(num) < tol) return 0
    // if very close to integer, snap
    const roundedInt = Math.round(num)
    if (Math.abs(num - roundedInt) < tol) return roundedInt
    // otherwise return with reasonable precision (12 significant digits)
    const s = Number(num.toPrecision(12))
    return s
  }

  // Format cleaned numeric as string for display: avoid trailing .0
  const formatForDisplay = (v) => {
    if (typeof v === 'number') {
      // use toString of Number to avoid scientific where possible
      return String(v)
    }
    return String(v)
  }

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

  // We need to re-map the grid structure to match the image
  const buttonGrid = [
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
    { label: isInverse ? 'sin⁻¹' : 'sin', value: isInverse ? 'asin(' : 'sin(', type: 'function' },
    { label: 'ln', value: 'log(', type: 'function' },
    { label: '7', value: '7', type: 'number' },
    { label: '8', value: '8', type: 'number' },
    { label: '9', value: '9', type: 'number' },
    { label: '÷', value: '/', type: 'operator' },
    // Row 3
    { label: 'π', value: 'pi', type: 'number' },
    { label: isInverse ? 'cos⁻¹' : 'cos', value: isInverse ? 'acos(' : 'cos(', type: 'function' },
    { label: 'log', value: 'log10(', type: 'function' },
    { label: '4', value: '4', type: 'number' },
    { label: '5', value: '5', type: 'number' },
    { label: '6', value: '6', type: 'number' },
    { label: '×', value: '*', type: 'operator' },
    // Row 4
    { label: 'e', value: 'e', type: 'number' },
    { label: isInverse ? 'tan⁻¹' : 'tan', value: isInverse ? 'atan(' : 'tan(', type: 'function' },
    { label: '√', value: 'sqrt(', type: 'function' },
    { label: '1', value: '1', type: 'number' },
    { label: '2', value: '2', type: 'number' },
    { label: '3', value: '3', type: 'number' },
    { label: '-', value: '-', type: 'operator' },
    // Row 5
    { label: 'Ans', value: 'Ans', type: 'memory' }, // Note: 'Ans' functionality is not implemented in this version for simplicity
    { label: 'EXP', value: 'e', type: 'operator' }, // Using 'e' for Euler's number
    { label: 'x^y', value: '^', type: 'operator' },
    { label: '0', value: '0', type: 'number' },
    { label: '.', value: '.', type: 'number' },
    { label: '=', value: '=', type: 'equals' },
    { label: '+', value: '+', type: 'operator' },
  ];

  return (
    <div className="w-full md:max-w-5xl mx-auto">
      <div className="bg-white w-full rounded-lg shadow-lg">
        <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Scientific Calculator</div>

        {/* Display: show expression (small) and result (large) when available */}
        <div className="p-4 bg-gray-100">
          <div className="text-sm text-gray-600 text-right mb-1 overflow-x-auto">{resultDisplay ? lastInputDisplay : ''}</div>
          <div className="bg-white w-full h-20 text-3xl md:text-4xl text-right pr-4 py-2 border rounded-md overflow-x-auto">
            {resultDisplay ? formatForDisplay(resultDisplay) : display}
          </div>
        </div>

        {/* Buttons */}
        <div className="p-4">
          <div className="grid grid-cols-4 md:grid-cols-7 gap-2">
              {buttonGrid.map((button, index) => {
               // Special styling for active mode buttons
               const isActiveRad = isRadians && button.value === 'Rad';
               const isActiveDeg = !isRadians && button.value === 'Deg';
               const activeClass = (isActiveRad || isActiveDeg) ? 'bg-red-200 ring-2 ring-red-400' : '';

               return (
                 <button
                   key={index}
                   onClick={() => handleButtonClick(button)}
                   className={`text-base font-semibold p-2 rounded-md transition-all duration-150 ease-in-out ${getButtonClass(button.type)} ${activeClass}`}
                 >
                   {button.label}
                 </button>
               )
             })}
           </div>
         </div>
      </div>
    </div>
   );
 }

 export default ScientificCalculator;
