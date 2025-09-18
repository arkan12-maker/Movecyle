import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLongArrowRight } from '@fortawesome/free-solid-svg-icons'

const Movecoin = () => {
  const riwayat = [
    {
      title: 'Total Koin',
      value: '1,100 Koin',
      desc: 'Selamat! Kamu telah mendapatkan koin dari penjualan dan pembelian di Mo-Velio.'
    },
    {
      title: 'Total Transaksi',
      value: '43 Transaksi',
      desc: 'Waw, Kamu telah melakukan transasksi sebanyak 43 kali di aplikasi ini!'
    }
  ]

  const penukaran = [
    {
      name: 'Donasi Panti',
      price: '1000 Koin',
      images: '/images/donasi.png'
    },
    {
      name: 'Donasi Kampus',
      price: '1500 Koin',
      images: '/images/donasi.png'
    },
    {
      name: 'Donasi Komunitas',
      price: '2000 Koin',
      images: '/images/donasi.png'
    },
    {
      name: 'Donasi Panti',
      price: '1000 Koin',
      images: '/images/donasi.png'
    }
  ]

  return (
    <>
      <div className='flex xl:flex-row flex-col bg-[url(/images/movecoin.png)] bg-cover w-full'>
        <Image
          src={'/images/shape3.png'}
          width={150}
          height={150}
          alt='logo'
          className='hidden xl:block mt-20 h-80'
        />

        <div className='flex flex-col items-center gap-8 mx-auto px-4 sm:px-6 md:px-10 py-16 sm:py-24 max-w-[95%] xl:max-w-[1400px]'>
          <h4 className='flex items-center gap-2 bg-white px-6 sm:px-10 py-2 rounded-2xl w-fit font-semibold text-[#036147] text-lg sm:text-xl'>
            MOVECOIN
          </h4>
          <h1 className='w-full max-w-[600px] font-semibold text-white text-3xl sm:text-4xl xl:text-6xl text-center'>
            TUKAR KOIN MU SEKARANG!
          </h1>

          <div className='bg-white p-6 sm:p-10 rounded-xl w-full'>
            <h1 className='font-semibold text-[#036147] text-xl sm:text-2xl text-center'>
              RIWAYAT
            </h1>
            <div className='flex xl:flex-row flex-col items-center gap-8 my-10'>
              <Image
                src={'/images/shape4.png'}
                width={200}
                height={200}
                alt='logo'
                className='mx-auto'
              />
              {riwayat.map((r, index) => (
                <div key={index} className='flex flex-col items-center text-center'>
                  <h4 className='bg-[#036147] px-6 sm:px-10 py-2 rounded-full w-fit font-semibold text-white text-lg sm:text-xl'>
                    {r.title}
                  </h4>
                  <p className='mt-4 font-semibold text-[#036147] text-2xl sm:text-3xl'>
                    {r.value}
                  </p>
                  <p className='mt-4 font-medium text-[#036147] text-base sm:text-lg'>
                    {r.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className='w-full'>
            <h1 className='font-semibold text-white text-xl sm:text-2xl text-left'>
              Penukaran Koin :
            </h1>
            <div className='gap-6 sm:gap-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 my-10'>
              {penukaran.map((p, index) => (
                <div key={index} className='flex flex-col items-center'>
                  <div className='flex flex-col items-center bg-white p-4 rounded-xl w-full'>
                    <Image src={p.images} width={200} height={200} alt='logo' className='w-full h-auto object-contain'/>
                    <p className='mt-2 font-semibold text-[#036147] text-base sm:text-lg'>
                      {p.price}
                    </p>
                    <h4 className='py-2 font-semibold text-lg sm:text-xl'>
                      {p.name}
                    </h4>
                  </div>
                  <Link
                    className='flex justify-center items-center gap-2 bg-white mt-4 sm:mt-8 px-6 sm:px-10 py-2 rounded-full font-semibold text-[#036147] text-base sm:text-lg'
                    href={''}
                  >
                    Selengkapnya <FontAwesomeIcon icon={faLongArrowRight} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Image
          src={'/images/shape3.png'}
          width={150}
          height={150}
          alt='logo'
          className='hidden xl:block mt-20 h-80 rotate-180'
        />
      </div>
    </>
  )
}

export default Movecoin