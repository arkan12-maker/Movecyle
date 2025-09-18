import React from 'react'
import Image from 'next/image'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const Movelio = () => {
  const desc = [
    { t: 'Terintegrasi AI' },
    { t: 'Harga Tetap' },
    { t: 'Real Time Pembelian' }
  ]
  return (
    <div
      id='movelio'
      className='flex xl:flex-row flex-col justify-between mx-auto mt-20 xl:mt-0 max-w-[600px] xl:max-w-[100%]'
    >
      <Image
        src={'/shape.png'}
        alt='hape'
        width={500}
        height={400}
        className='hidden xl:block'
      />
      <div className='flex flex-col items-center xl:items-start gap-10 mx-10 mt-5'>
        <h4 className='bg-[#036147] px-10 py-2 rounded-2xl w-fit font-semibold text-white text-xl'>
          MO-VELIO
        </h4>
          <h1 className='font-semibold text-4xl xl:text-6xl xl:text-left text-center'>
            JUAL SAMPAH MU DI <b className='text-[#45AE4D]'>MO-VELIO!</b>
          </h1>
        <ul className='flex xl:flex-row flex-col gap-4'>
          {desc.map((item, index) => (
            <li className='flex items-center gap-1 font-medium text-lg'>
              <Image src={'/v.png'} width={30} height={30} alt='' />
              {item.t}
            </li>
          ))}
        </ul>
        <h1 className='font-medium text-lg'>Pilih jenis sampah yang ingin kamu jual:</h1>
        <div className='flex gap-4'>
          <h4 className='flex items-center gap-2 bg-[#036147] px-6 py-3 rounded-2xl w-fit font-semibold text-white text-xl'>
            <svg
              width='57'
              height='57'
              viewBox='0 0 57 57'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <rect width='57' height='57' rx='28.5' fill='white' />
              <path
                d='M14.6667 16.5H41.3334V21.8333H14.6667V16.5ZM37.3334 23.1667H16V37.8333C16 38.5406 16.281 39.2189 16.7811 39.719C17.2812 40.219 17.9594 40.5 18.6667 40.5H37.3334C38.0406 40.5 38.7189 40.219 39.219 39.719C39.7191 39.2189 40 38.5406 40 37.8333V23.1667H37.3334ZM33.3334 31.1667H22.6667V28.5H33.3334V31.1667Z'
                fill='#036147'
              />
            </svg>
            Sampah Kering
          </h4>
          <h4 className='flex items-center gap-2 bg-[#036147] px-6 py-3 rounded-2xl w-fit font-semibold text-white text-xl'>
            <svg
              width='57'
              height='57'
              viewBox='0 0 57 57'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <rect width='57' height='57' rx='28.5' fill='white' />
              <path
                d='M33.3333 37.8334C33.6731 37.8338 34 37.9639 34.2471 38.1972C34.4942 38.4305 34.6429 38.7493 34.6629 39.0886C34.6828 39.4278 34.5724 39.7619 34.3543 40.0225C34.1362 40.2831 33.8268 40.4506 33.4893 40.4907L33.3333 40.5H22.6666C22.3268 40.4997 21.9999 40.3695 21.7528 40.1362C21.5057 39.903 21.357 39.5841 21.3371 39.2448C21.3171 38.9056 21.4275 38.5715 21.6456 38.3109C21.8638 38.0503 22.1732 37.8828 22.5106 37.8427L22.6666 37.8334H33.3333ZM38.6666 17.8334C39.3394 17.8332 39.9874 18.0872 40.4807 18.5447C40.974 19.0022 41.2762 19.6292 41.3266 20.3L41.3333 20.5V33.8334C41.3335 34.5061 41.0794 35.1541 40.622 35.6474C40.1645 36.1407 39.5375 36.4429 38.8666 36.4934L38.6666 36.5H17.3333C16.6605 36.5003 16.0125 36.2462 15.5192 35.7887C15.0259 35.3313 14.7238 34.7042 14.6733 34.0334L14.6666 33.8334V20.5C14.6664 19.8273 14.9205 19.1793 15.378 18.686C15.8354 18.1927 16.4624 17.8905 17.1333 17.84L17.3333 17.8334H38.6666Z'
                fill='#036147'
              />
            </svg>
            Barang Bekas
          </h4>
        </div>
      </div>
      <Image
        src={'/shape.png'}
        alt='hape'
        width={350}
        height={400}
        className='xl:hidden block mt-4'
      />
      <Image
        src={'/shape2.png'}
        alt='hape'
        width={300}
        height={200}
        className='hidden xl:flex mt-2'
      />
    </div>
  )
}

export default Movelio
