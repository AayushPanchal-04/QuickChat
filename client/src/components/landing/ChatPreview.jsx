import React from 'react'
import assets, { imagesDummyData, userDummyData } from '../../assets/assets'
import Bubble from './Bubble'

const [alison, martin, enrique, marco] = userDummyData

const people = [
  { user: alison, online: true, selected: true },
  { user: martin, online: true, unseen: 2 },
  { user: enrique },
  { user: marco },
]

// Static picture of the chat screen, laid out like the real one
const ChatPreview = () => (
  <div role="img" aria-label="Preview of a QuickChat conversation" className='bg-[#17122b] border-2 border-gray-600 rounded-2xl overflow-hidden grid md:grid-cols-[1fr_1.8fr] lg:grid-cols-[1fr_2fr_0.9fr] text-white text-left shadow-2xl shadow-black/60'>
    <div className='bg-[#8185B2]/10 p-5 max-md:hidden'>
      <img src={assets.logo} alt="" className='max-w-36' />
      <div className='bg-[#282142] rounded-full flex items-center gap-2 py-3 px-4 my-5'>
        <img src={assets.search_icon} alt="" className='w-3' />
        <span className='text-xs text-[#c8c8c8]'>Search User...</span>
      </div>
      {people.map(({ user, online, selected, unseen }) => (
        <div key={user._id} className={`flex items-center gap-3 p-3 rounded ${selected ? 'bg-[#282142]' : ''}`}>
          <img src={user.profilePic} alt="" className='w-9 aspect-square rounded-full' />
          <div className='flex-1 min-w-0 leading-5'>
            <p className='truncate'>{user.fullName}</p>
            <span className={`text-xs ${online ? 'text-green-400' : 'text-neutral-400'}`}>{online ? 'Online' : 'Offline'}</span>
          </div>
          {unseen && <span className='text-xs h-5 w-5 flex justify-center items-center rounded-full bg-violet-600'>{unseen}</span>}
        </div>
      ))}
    </div>

    <div className='flex flex-col min-w-0'>
      <div className='flex items-center gap-3 py-4 mx-4 border-b border-stone-600'>
        <img src={alison.profilePic} alt="" className='w-8 rounded-full' />
        <p className='text-lg flex items-center gap-2'>
          {alison.fullName}
          <span className='w-2 h-2 rounded-full bg-green-500'></span>
        </p>
      </div>
      <div className='flex-1 flex flex-col gap-3 p-4'>
        <Bubble>Are we still on for Saturday?</Bubble>
        <Bubble mine>Yes! I found the place I told you about</Bubble>
        <img src={imagesDummyData[0]} alt="" className='self-end w-56 sm:w-72 border border-gray-700 rounded-lg' />
        <Bubble>That looks great. See you at 10?</Bubble>
        <Bubble mine>See you there</Bubble>
      </div>
      <div className='flex items-center gap-3 p-4'>
        <div className='flex-1 flex items-center justify-between bg-gray-100/12 p-3 rounded-full text-sm text-gray-300'>
          Send a message
          <img src={assets.gallery_icon} alt="" className='w-5 mr-1' />
        </div>
        <img src={assets.send_button} alt="" className='w-8' />
      </div>
    </div>

    <div className='bg-[#8185B2]/10 p-5 pt-10 text-center max-lg:hidden'>
      <img src={alison.profilePic} alt="" className='w-20 mx-auto rounded-full' />
      <p className='mt-3 text-lg font-medium'>{alison.fullName}</p>
      <p className='mt-1 text-xs font-light text-gray-300'>Weekend hiker, weekday designer</p>
      <p className='mt-6 pt-5 border-t border-white/20 text-xs text-left'>Media</p>
      <div className='mt-2 grid grid-cols-2 gap-2'>
        {imagesDummyData.slice(0, 4).map((image) => (
          <img key={image} src={image} alt="" className='w-full aspect-square object-cover rounded-md' />
        ))}
      </div>
    </div>
  </div>
)

export default ChatPreview
