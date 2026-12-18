import React, { useState } from 'react'
import assets, { userDummyData } from '../../assets/assets'

const online = [true, true, false, false, true]
const unseen = [0, 3, 1, 0, 0]
const people = userDummyData.map((user, i) => ({ ...user, online: online[i], unseen: unseen[i] }))

// Sample contact list with a working search, like the app's sidebar
const PeopleDemo = () => {
  const [query, setQuery] = useState('')
  const matches = people.filter(({ fullName }) => fullName.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <div className='bg-[#1e1836] border-2 border-gray-600 rounded-2xl p-5 sm:p-7'>
      <label className='bg-[#2f274d] rounded-full flex items-center gap-3 px-5 focus-within:ring-2 focus-within:ring-violet-400'>
        <img src={assets.search_icon} alt="" className='w-4' />
        <input value={query} onChange={(e) => setQuery(e.target.value)} type="text" autoComplete="off"
          aria-label="Search the sample contacts" placeholder="Try searching for Marco"
          className='flex-1 min-w-0 py-3 bg-transparent outline-none placeholder-gray-300' />
      </label>
      <ul className='mt-4 h-90'>
        {matches.map((user) => (
          <li key={user._id} className='flex items-center gap-4 h-18 px-2'>
            <img src={user.profilePic} alt="" className='w-12 aspect-square rounded-full' />
            <div className='flex-1 min-w-0'>
              <p className='text-lg leading-6 truncate'>{user.fullName}</p>
              <p className={`text-sm ${user.online ? 'text-green-400' : 'text-neutral-400'}`}>{user.online ? 'Online' : 'Offline'}</p>
            </div>
            {user.unseen > 0 && (
              <span aria-label={`${user.unseen} unread`} className='text-sm h-7 w-7 flex justify-center items-center rounded-full bg-violet-600'>{user.unseen}</span>
            )}
          </li>
        ))}
        {matches.length === 0 && <li className='px-2 py-6 text-gray-300'>No one by that name in this sample list.</li>}
      </ul>
    </div>
  )
}

export default PeopleDemo
