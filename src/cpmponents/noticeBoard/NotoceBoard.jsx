import React from 'react'
import './noticeBoard.css'

export default function NotoceBoard() {
  return (
    <div className="noticeBoard">

      <button className="previous">prev</button>

      <div className="current">
        <img src="/noticeboardImage.webp" alt="" />
      </div>

      <button className="next">next</button>
      
    </div>
  )
}
