import Image from 'next/image'
import Link from 'next/link'

export default function Movegreen () {
  const dummy = [
    {
      images: '/images/donasi.png',
      category: 'Konservasi Hutan',
      title: ' Hutan Lestari',
      desc: ' Komunitas ini berfokus pada kegiatan konservasi dan edukasi tentang pentingnya menjaga hutan.',
      date: '2023-07-30'
    },
    {
      images: '/images/donasi.png',
      category: 'Konservasi Hutan',
      title: ' Hutan Lestari',
      desc: ' Komunitas ini berfokus pada kegiatan konservasi dan edukasi tentang pentingnya menjaga hutan.',
      date: '2023-07-30'
    },
    {
      images: '/images/donasi.png',
      category: 'Konservasi Hutan',
      title: ' Hutan Lestari',
      desc: ' Komunitas ini berfokus pada kegiatan konservasi dan edukasi tentang pentingnya menjaga hutan.',
      date: '2023-07-30'
    }
  ]
  return (
    <div className='bg-[url(/images/movegreen.png)] bg-cover w-full'>
      <div className='flex flex-col items-center mx-auto py-12'>
        <h4 className='flex justify-center bg-[#036147] px-10 py-2 rounded-2xl w-fit font-semibold text-white text-xl'>
          MOVEGREEN
        </h4>
        <h1 className='mt-4 font-bold text-[#036147] text-2xl xl:text-4xl'>
          AYO MENJADI BAGIAN <br /> PEGIAT LINGKUNGAN
        </h1>
      </div>

      <div className='gap-6 grid md:grid-cols-3 px-6 md:px-20'>
        {dummy.map((i, index) => (
          <div className='bg-white shadow-lg rounded-2xl overflow-hidden'>
            <Image
              src={i.images}
              alt='Hutan Lestari'
              width={400}
              height={250}
              className='w-full h-48 object-cover'
            />
            <div className='p-4'>
              <span className='text-gray-500 text-sm'>{i.category}</span>
              <h3 className='mt-2 font-bold text-[#036147] text-lg'>
                {i.title}
              </h3>
              <p className='mt-2 text-gray-600 text-sm'>{i.desc}</p>
              <p className='mt-4 text-gray-400 text-xs'>{i.date}</p>
            </div>
          </div>
        ))}
      </div>

      <div className='flex xl:flex-row flex-col justify-between bg-[#036147] mt-12 px-10 md:px-40 py-10 text-white'>
        <div className='flex flex-col gap-4'>
          <span className='bg-white px-4 py-1 rounded-full w-fit h-fit font-semibold text-[#036147] text-lg'>
            MOVECONNECT
          </span>
          <h2 className='mt-4 font-bold text-2xl md:text-3xl'>
            SEGERA BERGABUNG MENJADI MITRA KAMI!
          </h2>
          <p className='mt-4 max-w-3xl text-gray-100 text-sm md:text-base'>
            Bisnis Anda menghasilkan banyak sampah kantor seperti kertas, botol
            plastik, dan karton setiap harinya? Dapatkan manfaat ekonomis dan
            membantu lingkungan dengan mudah melalui kemitraan bersama kami.
          </p>
          <p className='mt-2 max-w-3xl text-gray-100 text-sm md:text-base'>
            Movegreen hadir sebagai solusi praktis bagi para pengusaha modern
            untuk mendaur ulang sampah kantor dengan lebih efisien. Dengan
            sistem pickup terjadwal, Anda dapat memastikan sampah kantor Anda
            dikelola dengan baik dan ramah lingkungan. Tidak hanya itu, Anda
            juga berkontribusi langsung pada ekonomi sirkular serta pelestarian
            lingkungan.
          </p>
        </div>

        <div className='flex flex-col items-center gap-4 mt-10'>
          <svg
            width='185'
            height='236'
            viewBox='0 0 185 236'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            <path
              d='M103.3 117.236L82.8558 143.365L72.0554 129.563C71.8588 129.311 71.6075 129.107 71.3206 128.967C71.0338 128.827 70.7189 128.754 70.3999 128.754C70.0808 128.754 69.7659 128.827 69.4791 128.967C69.1922 129.107 68.941 129.311 68.7443 129.563L42.5185 163.067C42.2758 163.377 42.1253 163.75 42.084 164.142C42.0428 164.534 42.1125 164.93 42.2852 165.285C42.4579 165.639 42.7266 165.938 43.0606 166.146C43.3946 166.355 43.7805 166.465 44.174 166.464H140.852C142.613 166.464 143.585 164.436 142.508 163.067L106.638 117.236C106.438 116.984 106.185 116.78 105.896 116.64C105.607 116.5 105.29 116.427 104.969 116.427C104.648 116.427 104.331 116.5 104.042 116.64C103.753 116.78 103.5 116.984 103.3 117.236ZM52.5568 99.5625C52.5568 102.357 53.6643 105.037 55.6355 107.012C57.6068 108.988 60.2804 110.098 63.0682 110.098C65.856 110.098 68.5296 108.988 70.5008 107.012C72.4721 105.037 73.5795 102.357 73.5795 99.5625C73.5795 96.7683 72.4721 94.0885 70.5008 92.1126C68.5296 90.1368 65.856 89.0268 63.0682 89.0268C60.2804 89.0268 57.6068 90.1368 55.6355 92.1126C53.6643 94.0885 52.5568 96.7683 52.5568 99.5625ZM182.53 59.158L125.979 2.47589C124.402 0.895536 122.273 0 120.04 0H8.40909C3.75781 0 0 3.76652 0 8.42857V227.571C0 232.233 3.75781 236 8.40909 236H176.591C181.242 236 185 232.233 185 227.571V65.1371C185 62.8982 184.107 60.7384 182.53 59.158ZM165.607 69.0089H116.151V19.4384L165.607 69.0089ZM166.08 217.036H18.9205V18.9643H98.2812V75.8571C98.2812 78.7911 99.4441 81.6049 101.514 83.6795C103.584 85.7541 106.391 86.9196 109.318 86.9196H166.08V217.036Z'
              fill='#D9D9D9'
            />
          </svg>
          <Link
            className='flex items-center gap-2 bg-[#CEC14C] mx-auto mt-4 xl:ml-0 px-3 py-2 rounded-full w-fit font-semibold text-[#036147] text-2xl xl:text-3xl'
            href={''}
          >
            Daftar Akun
            <Image
              src={'/arr.png'}
              width={50}
              height={50}
              alt=''
              className='w-[30px] xl:w-[40px]'
            />
          </Link>
        </div>
      </div>
    </div>
  )
}
