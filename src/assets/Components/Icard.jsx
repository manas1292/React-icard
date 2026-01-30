import React from 'react'
import './Icard.css'


function Icard({ sdata }) {
  return (
    <div className='container'>
      <img src={sdata.spic} height={100} width={200} style={{borderRadius: '50%'}} />
      <h2>Name: {sdata.sname}</h2>
      <h2>Rollno: {sdata.sroll}</h2>
      <h2>Branch: {sdata.sbranch}</h2>
      <h2>Section: {sdata.ssection}</h2>
      </div>
  )
}

export default Icard