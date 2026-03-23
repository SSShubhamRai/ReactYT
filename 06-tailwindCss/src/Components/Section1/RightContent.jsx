import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div className='h-full flex rounded-4xl  flex-nowrap overflow-x-auto p-6 gap-10 w-2/3' >
      {props.users.map(function(elem,idx){
        return <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag} intro={elem.intro} />

      })}

    </div>
  )
}

export default RightContent
