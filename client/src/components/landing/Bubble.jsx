import React from 'react'

const Bubble = ({ children, mine }) => (
  <p className={`p-3 max-w-[80%] text-sm font-light rounded-lg break-words text-white ${mine ? 'self-end rounded-br-none bg-violet-600' : 'self-start rounded-bl-none bg-[#352c58]'}`}>
    {children}
  </p>
)

export default Bubble
