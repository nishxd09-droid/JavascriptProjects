import React from 'react'

const Card = (props) => {
  return (
    <div className="rounded-lg bg-red-800 p-6 text-white">
      <h2 className="text-xl font-bold">{props.name}</h2>
      <p className="text-gray-400">{props.role}</p>
    </div>
  )
}

export default Card
