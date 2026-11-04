import React from 'react'
import ClassicTemplate from '../templates/ClassicTemplate'
import { mockWeddingData } from '../data/mockWeddingData'
import { classicChampagne } from '../theme/palettes'
import { classicTypography } from '../theme/typography'


export default function InvitationPage() {
  return (
    <ClassicTemplate
      palette={classicChampagne}
      typography={classicTypography}
      data={mockWeddingData}
    />
  )
}
