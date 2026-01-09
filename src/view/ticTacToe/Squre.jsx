import React from 'react'

const Squre = (props) => {
  return (
    <div className='flex items-center justify-center border border-black h-20 w-20'  onClick={props.onClick} style={{ pointerEvents: props.disable ? 'none' : 'auto', opacity: props.disable ? 0.5 : 3 }}>
        <h2>{props.value}</h2>
    </div>
  )
}

export default Squre