import React from 'react'

import Link from 'next/link'
import { link } from './datas'

const Footer = () => {
  return (
    <div className='bg-[#F6F3EE] px-10 xl:px-40 py-8'>
      <ul className='flex gap-2 font-medium text-[#036147] text-lg'>
        {link.map((m, index) => (
          <Link href={m.url} key={index}>
            {m.name}
          </Link>
        ))}
      </ul>
      <div className='flex justify-between mt-2 text-lg'>
        <span className='font-semibold'>Copyright &copy; 2023 MoveCycle</span>
        <span>Powered by <i><b>AnakMama</b></i></span>
      </div>
    </div>
  )
}

export default Footer
