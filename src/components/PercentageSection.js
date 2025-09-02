import React from 'react'
import PercentOfCard from './PercentOfCard'
import WhatPercentCard from './WhatPercentCard'
import PercentDifferenceCard from './PercentDifferenceCard'
import PercentChangeCard from './PercentChangeCard'
import PercentToFracCard from './PercentToFracCard'
import PercentToDecimalCard from './PercentToDecimalCard'

export default function PercentageSection() {
  return (
    <div className="mt-6">
      <div className="mb-2 font-bold">Percentage Calculator</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <PercentOfCard />
        <WhatPercentCard />
        <PercentDifferenceCard />
        <PercentChangeCard />
        <PercentToFracCard />
        <PercentToDecimalCard />
      </div>
    </div>
  )
}

