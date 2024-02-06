/* eslint-disable @next/next/no-img-element */
import Link from "next/link"
import Shiva from '@public/assets/images/shiva.png'
import Image from "next/image"

const Footer = ( { className }: { className?: string } ) => {
    return (
        <div className={ className }>
            <div
                className='mt-10 -mb-5 bg-gradient-to-b from-transparent from-65% to-b1 w-full'
            >
                <Image
                    src={ Shiva }
                    alt='shiva'
                    width={ 432 }
                    className='mx-auto pt-10 '
                    loading='lazy'
                    priority={ false }
                />
            </div>

            <footer className='pb-12 pt-[4px] bg-gradient-to-tr from-b1 to-slate-400 w-full' >
                <div className="h-[4px] w-full bg-a1 mb-10 "></div>
                <div className='leading-12 text-a2 m-auto flex flex-col sm:flex-row justify-around text-center gap-4'>
                    <span>&copy; { new Date().getFullYear() } Espaço de Yoga Casa de Elo</span>
                    <span><Link href="/sobre" className='text-a2 hover:text-a1'>Sobre nós</Link></span>
                </div>
            </footer>
        </div>
    )
}
export default Footer
