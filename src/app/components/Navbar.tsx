'use client'
import Image from 'next/image'
import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import {
  faInstagram,
  faTiktok,
  faFacebookF
} from '@fortawesome/free-brands-svg-icons'
import { icon } from '@fortawesome/fontawesome-svg-core'
import { useEffect, useState } from 'react'
import { link } from './datas'



export default function Navbar () {
  const [isOpen, setIsOpen] = useState(false)

  const socialMedia = [
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/movecycle/',
      icon: faInstagram
    },
    {
      name: 'TikTok',
      url: 'https://www.tiktok.com/@movecycle',
      icon: faTiktok
    },
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/movecycle',
      icon: faFacebookF
    }
  ]

  const handleOpen = () => {
    if (isOpen === true) {
      setIsOpen(false)
    } else {
      setIsOpen(true)
    }
  }

  return (
    <div className='block xl:flex justify-center mx-10 xl:mx-auto my-10 max-w-[1000px]'>
      <div className='flex justify-between items-center w-full'>
        <button
          onClick={() => handleOpen()}
          className='lg:hidden block cursor-pointer'
        >
          <FontAwesomeIcon icon={faBars} className='text-black text-xl' />
        </button>

        <Image
          src={'/logo.png'}
          width={150}
          height={100}
          className='h-[25px]'
          alt={'logo'}
        />

        <nav
          id='navbar'
          className='hidden z-300 xl:fixed xl:flex gap-8 bg-[#036147] shadow-lg ml-60 px-8 py-3 rounded-4xl'
        >
          {link.map((l, index) => (
            <Link
              key={index}
              href={l.url}
              className='font-medium text-white text-lg'
            >
              {l.name}
            </Link>
          ))}
        </nav>

        <ul className='flex items-center gap-3'>
          {socialMedia.map((s, index) => (
            <Link
              className='bg-[#036147] p-1 rounded-full'
              href={s.url}
              key={index}
            >
              <FontAwesomeIcon icon={s.icon} className='text-white text-lg' />
            </Link>
          ))}
        </ul>
      </div>
      {isOpen && (
        <nav className='mt-10 border-gray-400 border-t-1'>
          {link.map((l, index) => (
            <Link
              key={index}
              href={l.url}
              className='block mx-1 mt-2 pl-2 hover:border-[#036147] hover:border-l-4 font-semibold text-black text-lg transition duration-300 ease-in-out'
            >
              {l.name}
            </Link>
          ))}
        </nav>
      )}
    </div>
  )
}


