import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

const Pg1content = () => {
  return (
    <div className='py-10 flex gap-10 items-center h-[90vh] bg-amber-800'>
        <Leftcontent/>
        <Rightcontent/>
    </div>
  )
}

export default Pg1content