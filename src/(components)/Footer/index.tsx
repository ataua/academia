import Link from "next/link"

const Footer = () => {
    return (
        <footer className='w-[100vw] pb-4 pt-[4px] bg-gradient-to-tr from-b1 to-slate-400 absolute bottom-0' >
            <div className="h-[4px] w-full bg-a1 mb-2"></div>
            <div className='leading-12 text-a2 max-w-[900px] m-auto flex justify-around'>
                <span>&copy; { new Date().getFullYear() } Espaço de Yoga Casa de Elo</span>
                <span><Link href="/sobre" className='hover:text-a1'>Sobre nós</Link></span>
            </div>
        </footer>
    )
}
export default Footer
