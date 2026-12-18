import React, { useEffect, useRef, useState } from 'react'
import assets, { userDummyData } from '../../assets/assets'
import Bubble from './Bubble'

const [alison, martin] = userDummyData

const ChatWindow = ({ me, other, messages, onSend }) => {
  const [text, setText] = useState('')
  const listRef = useRef(null)
  const myName = me.fullName.split(' ')[0]

  // Scroll only the message list, never the whole page
  useEffect(() => {
    listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    onSend(me._id, text.trim())
    setText('')
  }

  return (
    <div className='min-w-0'>
      <p className='mb-3 text-gray-300'>{myName}'s screen</p>
      <div className='bg-[#17122b] border-2 border-gray-600 rounded-2xl overflow-hidden'>
        <div className='flex items-center gap-3 py-3 mx-4 border-b border-stone-600'>
          <img src={other.profilePic} alt="" className='w-8 rounded-full' />
          <p className='text-lg flex items-center gap-2'>
            {other.fullName}
            <span className='w-2 h-2 rounded-full bg-green-500'></span>
          </p>
        </div>
        <div ref={listRef} role="log" aria-label={`Messages on ${myName}'s screen`} tabIndex={0} className='h-72 overflow-y-auto p-4 flex flex-col gap-3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-violet-400'>
          {messages.map((message) => (
            <Bubble key={message.id} mine={message.from === me._id}>{message.text}</Bubble>
          ))}
        </div>
        <form onSubmit={handleSubmit} className='flex items-center gap-2 p-3'>
          <input value={text} onChange={(e) => setText(e.target.value)} maxLength={200} autoComplete="off"
            aria-label={`Write as ${myName}`} placeholder={`Write as ${myName}`}
            className='flex-1 min-w-0 bg-gray-100/12 py-3 px-4 rounded-full placeholder-gray-300 outline-none focus:ring-2 focus:ring-violet-400' />
          <button type="submit" aria-label={`Send as ${myName}`} className='p-1.5 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-violet-400'>
            <img src={assets.send_button} alt="" className='w-8' />
          </button>
        </form>
      </div>
    </div>
  )
}

// Two sample screens sharing one conversation. Nothing here is sent to the server.
const LiveDemo = () => {
  const [messages, setMessages] = useState([
    { id: 0, from: alison._id, text: 'Did you get the train?' },
    { id: 1, from: martin._id, text: 'Just sat down. Window seat!' },
    { id: 2, from: alison._id, text: 'Send me a photo when you pass the lake' },
  ])

  const send = (from, text) => setMessages((prev) => [...prev, { id: prev.length, from, text }])

  return (
    <div className='grid md:grid-cols-2 gap-8'>
      <ChatWindow me={martin} other={alison} messages={messages} onSend={send} />
      <ChatWindow me={alison} other={martin} messages={messages} onSend={send} />
    </div>
  )
}

export default LiveDemo
