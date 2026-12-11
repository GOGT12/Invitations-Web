import React from 'react'
import ClassicTemplate from '../templates/ClassicTemplate'
import { mockWeddingData } from '../data/mockWeddingData'
import { classicChampagne } from '../theme/palettes'
import { classicTypography } from '../theme/typography'
import { classic } from '../theme/display'


export default function InvitationPage() {
  return (
    <ClassicTemplate
      palette={classicChampagne}
      typography={classicTypography}
      display={classic}
      data={mockWeddingData}
    />
  )
}
