import Link from "next/link"

const Footer = () => {
    return (
        <footer className='w-[100vw] py-4 mt-4 bg-cyan-500 absolute bottom-0' >
            <div className='leading-12 text-blue-800 max-w-[900px] m-auto flex justify-between'>
                <span>&copy; { new Date().getFullYear() } Espaço de Yoga Casa de Elo</span>
                <span><Link href="/sobre">Sobre nós</Link></span>
            </div>
        </footer>
    )
}
export default Footer
