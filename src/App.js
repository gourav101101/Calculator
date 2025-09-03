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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2 mb-4">
          <LogBase2Calculator />
          <LogBase2ArgumentCalculator />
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




      </div>
    </div>
  )
}
