import Image from 'next/image'
import Link from 'next/link'

export const Hero = () => {
  return (
    <div className='bg-[#036147]'>
      <div className='flex flex-wrap justify-center xl:justify-between mx-auto max-w-[550px] xl:max-w-[1280px] xl:h-[550px]'>
        <div className='flex flex-col gap-5 m-20'>
          <Image
            src={'/logo.png'}
            alt='logo'
            width={400}
            height={400}
            className='z-100 relative mt-5'
          />
          <p className='xl:w-[600px] font-light text-white text-lg xl:text-xl xl:text-left text-center'>
            MoveCycle merupakan platform website untuk penjualan sampah kering
            dan barang elektronik bekas menjadi cuan.
          </p>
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
          <i className='mt-4 font-medium text-white text-3xl xl:text-left text-center'>
            #MOVE GREEN, LIVE CLEAN
          </i>
        </div>

        <div className='-mt-20 xl:mt-0'>
          <div className='absolute bg-white mt-20 rounded-full w-[400px] xl:w-[500px] h-[400px] xl:h-[500px]'></div>
          <Image
            src='/hero2.png'
            alt='hero'
            width={450}
            height={2000}
            className='z-100 relative mt-5 w-[350px] xl:w-[450px]'
          />
        </div>
      </div>
      <Image
        src='/hero.png'
        alt='hero'
        width={2000}
        height={2000}
        className='z-100 relative xl:-mt-20 w-full'
      />
    </div>
  )
}
