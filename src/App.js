import SimpleBinaryCalculator from './components/SimpleBinaryCalculator'
import BinToDec from './components/BinToDec'
import DecToBin from './components/DecToBin'
import ExponentCalculator from './components/ExponentCalculator'
import FractionSection from './components/FractionSection'
import HexCalc from './components/HexCalc'
import HexToDec from './components/HexToDec'
import DecToHex from './components/DecToHex'
import PercentageSection from './components/PercentageSection'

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

      </div>
    </div>
  )
}
