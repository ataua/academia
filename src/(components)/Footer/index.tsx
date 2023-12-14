/* eslint-disable @next/next/no-img-element */
import Link from "next/link"
import Shiva from '@public/assets/images/shiva.png'
import Image from "next/image"

const Footer = () => {
    return (
        <>
            <div
                className='w-full mt-10 bg-gradient-to-b from-transparent from-60% to-b1'
            >
                <Image
                    src={ Shiva }
                    alt='shiva'
                    width={ 632 }
                    className='mx-auto pt-10 '
                    loading='lazy'
                    priority={ false }
                />
            </div>

            <footer className='w-[100vw] pb-12 pt-[4px] bg-gradient-to-tr from-b1 to-slate-400 absolute bottom-0' >
                <div className="h-[4px] w-full bg-a1 mb-10 "></div>
                <div className='leading-12 text-a2 max-w-[1080px] m-auto flex flex-col sm:flex-row justify-around text-center gap-4'>
                    <span>&copy; { new Date().getFullYear() } Espaço de Yoga Casa de Elo</span>
                    <span><Link href="/sobre" className='text-a2 hover:text-a1'>Sobre nós</Link></span>
                </div>
            </footer>
        </>
    )
}
export default Footer
