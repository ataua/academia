const Asana = await import( `@public/assets/images/yoga/${ Math.floor( Math.random() * 22 ) + 1 }.png` )
import Loading from '../components/Loading';

import { useSession, signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Suspense } from 'react';

const Home = () => {
    const router = useRouter()
    const { data: session } = useSession()
    const user = session?.user

    user?.isAdmin && router.push( '/admin' )
    user?.isInstructor && router.push( '/instrutor' )
    user && router.push( '/aluno' )

    return (
        <Suspense fallback={ <Loading /> }>
            <style jsx>
                { `
            .masked {
                mask: url(${ Asana.default.src });
            }
        `}
            </style>
            <main className='flex flex-col justify-start items-center h-full max-width-[960] m-auto'>
                <h1>Casa de Elo / Yoga Mudras</h1>
                <h2>Seja bem-vindo(a)</h2>
                <p>Se já for nosso aluno, clique no botão abaixo para acessar, ou cadastre-se:</p>
                <div className='flex flex-row w-100 gap-2 p-2'>
                    <button className='p-2 text-white bg-blue-500 rounded-md hover:bg-blue-400' onClick={ () => router.push( '/login' ) }>Entrar</button>
                    <button className='p-2 text-white bg-blue-500 rounded-md hover:bg-blue-400' onClick={ () => router.push( '/signin' ) }>Novo usuário</button>
                </div>
                <div className={ `mt-auto bg-gradient-to-b from-orange-600 to-amber-400 via-sky-400 masked w-[450px] h-[450px]` } ></div>
            </main >
        </Suspense>
    )

}

export default Home
