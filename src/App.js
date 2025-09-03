import SimpleBinaryCalculator from './components/SimpleBinaryCalculator'
import BinToDec from './components/BinToDec'
import DecToBin from './components/DecToBin'
import ExponentCalculator from './components/ExponentCalculator'
import FractionSection from './components/FractionSection'
import HexCalc from './components/HexCalc'
import HexToDec from './components/HexToDec'
import DecToHex from './components/DecToHex'
import PercentageSection from './components/PercentageSection'
import LogBase2Calculator from './components2/LogBase2Calculator'
import LogBase2ArgumentCalculator from './components2/LogBase2ArgumentCalculator'
import LogCalculator from './components2/LogCalculator'
import LogArgumentCalculator from './components2/LogArgumentCalculator'
import LogBaseCalculator from './components2/LogBaseCalculator'
import PercentGivenValueCalculator from "./components2/PercentGivenValueCalculator";
import PercentageErrorCalculator from './components2/PercentageErrorCalculator'
import PercentageExperimentalCalculator from './components2/PercentageExperimentalCalculator'
import PercentageTheoreticalCalculator from './components2/PercentageTheoreticalCalculator'
import PermutationCombinationCalculator from './components2/PermutationCombinationCalculator'
import RemainderCalculator from './components2/RemainderCalculator'
import RoundingCalculator from './components2/RoundingCalculator'
import SignificantFiguresCalculator from './components2/SignificantFiguresCalculator'
import TwosComplementCalculator from './components2/TwosComplementCalculator'
import ValueGivenPercentCalculator from './components2/ValueGivenPercentCalculator'
import ScientificCalculator from "./components2/ScientificCalculator";

export default function App() {
  return (
    <div className="min-h-screen p-6 bg-gray-100 flex justify-center items-start">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4 font-bold">Binary Calculator</div>
        <div className="grid grid-cols-3 gap-4">
          <SimpleBinaryCalculator />
          <BinToDec />
          <DecToBin />
        </div>

        <div className="mb-0 mt-4 font-bold">Binary Calculator</div>
        <div className="mt-2 grid grid-cols-1 gap-4 ">
          <ExponentCalculator />
        </div>

        <FractionSection />


        <div className="mt-4 font-bold">Hex Calculator</div>
        <div className="grid grid-cols-3 gap-4 mt-2 mb-4">
          <HexCalc />
          <HexToDec />
          <DecToHex />
        </div>

        <PercentageSection />

        <div className="mt-4 font-bold">Log Base 2 Calculator</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2 mb-4">
          <div className="max-w-sm mx-auto w-full"><LogBase2Calculator /></div>
          <div className="max-w-sm mx-auto w-full"><LogBase2ArgumentCalculator /></div>
           {/* placeholder so each card matches the width of 3-column cards */}
           <div />
         </div>

        <div className="mt-4 font-bold">Log Calculator</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2 mb-4">
          <LogCalculator />
          <LogArgumentCalculator />
          <LogBaseCalculator />
        </div>


        <div className="mt-4 font-bold">Percent Given Value Calculator</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2 mb-4">
          <PercentGivenValueCalculator/>
        </div>

        <div className="mt-4 font-bold">Percentage Error Calculators</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2 mb-4">
          <PercentageErrorCalculator />
          <PercentageExperimentalCalculator />
          <PercentageTheoreticalCalculator />
        </div>

        <div className="mt-4 font-bold">Permutation and Combination Calculator</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2 mb-4">
          <PermutationCombinationCalculator />
          {/* placeholders so the single card matches the width of a 3-column layout */}
          <div />
          <div />
        </div>

        <div className="mt-4 font-bold">Remainder Calculator</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2 mb-4">
          <RemainderCalculator />
          <div />
          <div />
        </div>

        <div className="mt-4 font-bold">Rounding Calculator</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2 mb-4">
          <RoundingCalculator />
          <div />
          <div />
        </div>

        <div className="mt-4 font-bold">Significant Figures Calculator</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2 mb-4">
          <SignificantFiguresCalculator />
          <div />
          <div />
        </div>

        <div className="mt-4 font-bold">Two's Complement Calculator</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2 mb-4">
          <TwosComplementCalculator />
          <div />
          <div />
        </div>

        <div className="mt-4 font-bold">Value Given Percent Calculator</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2 mb-4">
          <ValueGivenPercentCalculator />
          <div />
          <div />
        </div>


        <div className="mt-4 font-bold">Scientific Calculator</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2 mb-4">
          <ScientificCalculator />
          <div />
          <div />
        </div>

      </div>
    </div>
  )
}
