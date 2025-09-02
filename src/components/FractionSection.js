import React from 'react'
import MixedCard from './MixedCard'
import SimplifyMixedCard from './SimplifyMixedCard'
import DecToFracCard from './DecToFracCard'
import FracToDecCard from './FracToDecCard'
import FracToPercentCard from './FracToPercentCard'
import PercentToFracCard from './PercentToFracCard'
import SimplifyFracCard from './SimplifyFracCard'

export default function FractionSection() {
  return (
    <div className="mt-6">
      <div className="mb-2 font-bold">Fraction Calculator</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <SimplifyFracCard />
        <MixedCard />
        <SimplifyMixedCard />
        <DecToFracCard />
        <FracToDecCard />
        <FracToPercentCard />
        <PercentToFracCard />
      </div>
    </div>
  )
}
