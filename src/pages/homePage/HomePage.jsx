import React from 'react'
import Header from '../../cpmponents/header/Header'
import NoticeBoard from '../../cpmponents/noticeBoard/NotoceBoard'
import BestDeal from '../../cpmponents/bestAndNew/BestDeal'

export default function HomePage() {
  return (
    <>
      <Header />
      <NoticeBoard />
      <BestDeal />
    </>
  )
}
