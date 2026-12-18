import React from 'react'
import { Link } from 'react-router-dom'
import assets, { imagesDummyData, userDummyData } from '../assets/assets'
import ChatPreview from '../components/landing/ChatPreview'
import LiveDemo from '../components/landing/LiveDemo'
import PeopleDemo from '../components/landing/PeopleDemo'

const richard = userDummyData[4]

const navLinks = [
  { href: '#live', label: 'Live chat' },
  { href: '#people', label: 'People' },
  { href: '#photos', label: 'Photos' },
  { href: '#start', label: 'Get started' },
  { href: '#questions', label: 'Questions' },
]

const steps = [
  { title: 'Create your account', text: 'Enter your name, email address and a password.' },
  { title: 'Write a short bio', text: 'One line is enough. You can change it whenever you like.' },
  { title: 'Pick someone and say hi', text: 'Choose a name from the list and send your first message.' },
]

const questions = [
  {
    question: 'Do I need to install anything?',
    answer: 'No. QuickChat runs in your web browser. Open the page, log in and start chatting.',
  },
  {
    question: 'Can I use it on my phone?',
    answer: 'Yes. On a small screen you see your contacts first, and the conversation fills the screen when you open it.',
  },
  {
    question: 'What happens if my friend is offline?',
    answer: 'Your message is saved. They will see an unread count next to your name the next time they log in.',
  },
  {
    question: 'Who can find me?',
    answer: 'Everyone with a QuickChat account can see your name, photo, bio and online status, and can send you a message.',
  },
  {
    question: 'What kind of pictures can I send?',
    answer: 'You can send JPG and PNG images in any conversation.',
  },
  {
    question: 'Are there group chats?',
    answer: 'No. Every conversation is between two people.',
  },
]

const container = 'max-w-6xl mx-auto px-5 sm:px-8'
const section = 'scroll-mt-16 py-20 lg:py-32'
const heading = 'text-4xl sm:text-5xl font-medium leading-[1.1] text-balance'
const lead = 'mt-5 text-lg text-gray-300 font-light max-w-lg'
const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400'
const primaryButton = `inline-block py-3.5 px-8 bg-gradient-to-r from-purple-400 to-violet-600 text-white rounded-md hover:brightness-110 transition ${focusRing}`
const outlineButton = `inline-block py-3.5 px-8 border border-gray-500 rounded-md bg-white/8 hover:bg-white/15 transition ${focusRing}`

const LandingPage = () => {
  return (
    <div className='text-white bg-[#0d0a18]'>

      <header className='sticky top-0 z-30 bg-[#0d0a18]/95 border-b border-white/10'>
        <div className={`${container} h-16 flex items-center justify-between gap-6`}>
          <a href="#top" className={focusRing}><img src={assets.logo} alt="QuickChat" className='w-32 sm:w-36' /></a>
          <nav aria-label="Page sections" className='flex gap-7 max-lg:hidden'>
            {navLinks.map(({ href, label }) => (
              <a key={href} href={href} className={`text-gray-300 hover:text-white ${focusRing}`}>{label}</a>
            ))}
          </nav>
          <div className='flex items-center gap-5'>
            <Link to="/login" state={{ mode: 'Login' }} className={`py-2 hover:text-violet-300 ${focusRing}`}>Login</Link>
            <Link to="/login" state={{ mode: 'Sign up' }} className={`max-sm:hidden py-2 px-5 rounded-md bg-violet-600 hover:bg-violet-500 transition ${focusRing}`}>Create Account</Link>
          </div>
        </div>
      </header>

      <main id="top" className='scroll-mt-16'>

        <section className='relative isolate overflow-hidden'>
          {/* Blurred and darkened so text stays readable, then faded into the page color */}
          <div className="absolute inset-0 -z-10 scale-110 bg-[url('/bgImage.svg')] bg-cover bg-center blur-2xl brightness-60"></div>
          <div className='absolute inset-x-0 bottom-0 h-1/2 -z-10 bg-gradient-to-t from-[#0d0a18] to-transparent'></div>
          <div className={`${container} pt-16 sm:pt-24 pb-20 lg:pb-28 text-center`}>
            <h1 className='text-5xl sm:text-7xl lg:text-8xl font-medium leading-[1.02] text-balance'>Chat anytime, anywhere</h1>
            <p className='mt-6 mx-auto text-lg sm:text-xl text-gray-200 font-light max-w-xl text-balance'>
              Send messages and photos to your friends and get their replies in real time, right in your browser.
            </p>
            <div className='mt-9 mb-14 sm:mb-20 flex flex-wrap justify-center gap-4'>
              <Link to="/login" state={{ mode: 'Sign up' }} className={primaryButton}>Create Account</Link>
              <a href="#live" className={outlineButton}>Try the demo</a>
            </div>
            <ChatPreview />
          </div>
        </section>

        <section id="live" className={section}>
          <div className={container}>
            <div className='mb-12 lg:grid lg:grid-cols-2 lg:gap-12 lg:items-end'>
              <h2 className={heading}>Type on one screen, read it on the other</h2>
              <p className={lead}>
                This is how a conversation feels when both of you are online. Write something as Martin and watch it land on Alison's side.
              </p>
            </div>
            <LiveDemo />
            <p className='mt-5 text-sm text-gray-400'>This is a sample chat. Nothing you type here is sent or saved.</p>
          </div>
        </section>

        <section id="people" className={`${section} bg-[#16112a]`}>
          <div className={`${container} grid lg:grid-cols-2 items-center gap-12 lg:gap-20`}>
            <div>
              <h2 className={heading}>Know who is around before you write</h2>
              <p className={lead}>Your contact list answers the small questions at a glance.</p>
              <dl className='mt-8 grid gap-6 max-w-lg'>
                <div>
                  <dt className='text-xl font-medium text-green-400'>Online right now</dt>
                  <dd className='mt-1 text-gray-300 font-light'>The status under each name changes as people come and go.</dd>
                </div>
                <div>
                  <dt className='text-xl font-medium'>Unread messages, counted</dt>
                  <dd className='mt-1 text-gray-300 font-light'>A number beside a name shows how many messages you have not opened.</dd>
                </div>
                <div>
                  <dt className='text-xl font-medium'>Search by name</dt>
                  <dd className='mt-1 text-gray-300 font-light'>Type a few letters and the list narrows down as you go.</dd>
                </div>
              </dl>
            </div>
            <PeopleDemo />
          </div>
        </section>

        <section id="photos" className={section}>
          <div className={container}>
            <div className='grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4'>
              {imagesDummyData.slice(0, 4).map((image, i) => (
                <img key={image} src={image} alt="" loading="lazy" className={`w-full h-48 sm:h-72 object-cover rounded-xl ${i % 2 ? 'lg:mt-12' : ''}`} />
              ))}
            </div>
            <div className='mt-12 lg:grid lg:grid-cols-2 lg:gap-12 lg:items-end'>
              <h2 className={heading}>Share the photo, not just the story</h2>
              <p className={lead}>
                Send pictures inside any chat. On a larger screen, every photo you share stays together beside the conversation, so it is easy to find later.
              </p>
            </div>
          </div>
        </section>

        <section className={`${section} bg-[#16112a]`}>
          <div className={`${container} grid lg:grid-cols-2 items-center gap-12 lg:gap-20`}>
            <div className='bg-[#1e1836] border-2 border-gray-600 rounded-2xl p-8 sm:p-12 text-center max-lg:order-last'>
              <img src={richard.profilePic} alt="" loading="lazy" className='w-40 sm:w-52 mx-auto rounded-full' />
              <p className='mt-6 text-3xl font-medium flex items-center justify-center gap-3'>
                {richard.fullName}
                <span className='w-3 h-3 rounded-full bg-green-500'></span>
              </p>
              <p className='mt-2 text-lg text-gray-300 font-light'>Coffee first, then everything else</p>
            </div>
            <div>
              <h2 className={heading}>Put a face to your name</h2>
              <p className={lead}>
                Add a photo and a short bio so friends know it is really you. Change your name, picture or bio from your profile page at any time.
              </p>
            </div>
          </div>
        </section>

        <section id="start" className={section}>
          <div className={container}>
            <h2 className={heading}>Start chatting in three steps</h2>
            <ol className='mt-12 grid md:grid-cols-3 gap-10'>
              {steps.map(({ title, text }, i) => (
                <li key={title} className='max-md:grid max-md:grid-cols-[3.5rem_1fr]'>
                  <span aria-hidden="true" className='block text-6xl font-medium text-violet-400 leading-none'>{i + 1}</span>
                  <div className='md:mt-6'>
                    <h3 className='text-2xl font-medium'>{title}</h3>
                    <p className='mt-2 text-gray-300 font-light max-w-xs'>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="questions" className={`${section} bg-[#16112a]`}>
          <div className={`${container} grid lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-20`}>
            <h2 className={heading}>Questions people ask first</h2>
            <div className='border-b border-gray-600'>
              {questions.map(({ question, answer }) => (
                <details key={question} className='group border-t border-gray-600'>
                  <summary className={`flex items-center justify-between gap-6 py-5 text-xl cursor-pointer list-none [&::-webkit-details-marker]:hidden ${focusRing}`}>
                    {question}
                    <span aria-hidden="true" className='text-3xl font-light leading-none text-violet-400 group-open:rotate-45 transition-transform motion-reduce:transition-none'>+</span>
                  </summary>
                  <p className='pb-6 pr-10 text-gray-300 font-light max-w-xl'>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className='bg-violet-700 py-20 lg:py-28'>
          <div className={`${container} text-center`}>
            <div className='flex justify-center -space-x-4'>
              {userDummyData.map((user) => (
                <img key={user._id} src={user.profilePic} alt="" loading="lazy" className='w-16 sm:w-20 rounded-full border-4 border-violet-700' />
              ))}
            </div>
            <h2 className='mt-8 text-4xl sm:text-6xl font-medium leading-[1.05] text-balance'>Your friends are one message away</h2>
            <Link to="/login" state={{ mode: 'Sign up' }} className='mt-9 inline-block py-3.5 px-8 rounded-md bg-white text-violet-800 font-medium hover:bg-violet-100 transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'>Create Account</Link>
          </div>
        </section>
      </main>

      <footer className={`${container} py-12`}>
        <div className='flex flex-wrap items-center justify-between gap-x-10 gap-y-6'>
          <img src={assets.logo} alt="QuickChat" className='w-36' />
          <nav aria-label="Footer" className='flex flex-wrap gap-x-7 gap-y-3'>
            {navLinks.map(({ href, label }) => (
              <a key={href} href={href} className={`text-gray-300 hover:text-white ${focusRing}`}>{label}</a>
            ))}
          </nav>
        </div>
        <div className='mt-8 flex flex-wrap justify-between gap-x-10 gap-y-2 text-sm text-gray-400'>
          <p>
            Developed by{' '}
            <a href="https://aayushpanchal.in" target="_blank" rel="noopener" className={`text-violet-300 underline underline-offset-4 hover:text-white ${focusRing}`}>Aayush Panchal</a>
          </p>
          <p>© {new Date().getFullYear()} QuickChat</p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
