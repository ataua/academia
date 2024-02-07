/* eslint-disable @next/next/no-img-element */
import Link from "next/link"
import Shiva from '@public/assets/images/shiva.png'
import Image from "next/image"

const Footer = ( { className }: { className?: string } ) => {
    return (
        <>
            <div className='w-full pt-10 relative'>
                <Image
                    src={ Shiva }
                    alt='shiva'
                    width={ 420 }
                    loading='lazy'
                    priority={ false }
                    className='mx-auto mb-2 z-10'
                />
            </div>

            <footer className=' relative w-full pb-12 pt-[4px] bg-gradient-to-tr from-b1 to-slate-400 -mt-4 z-20' >
                <div className="h-[4px] w-full bg-a1 mb-10 "></div>
                <div className='leading-12 text-a2 m-auto flex flex-col sm:flex-row justify-around text-center gap-4'>
                    <span>&copy; { new Date().getFullYear() } Espaço de Yoga Casa de Elo</span>
                    <span><Link href="/sobre" className='text-a2 hover:text-a1'>Sobre nós</Link></span>
                </div>
            </footer>
        </>
    )
}
export default Footer
