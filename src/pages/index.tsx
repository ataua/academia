import { useUser } from "@/context/UserContext"
import { useSession, signIn, signOut } from "next-auth/react"
import { env } from "process"

const Home = () => {
    const { data: session, status } = useSession()
    const { user, setUser } = useUser()
    console.log( session, user )

    return (
        <main>
            { session ? ( <>
                <h1>Bem-vindo (a), { session?.user?.name }.</h1>
                <h2>Escolha sua opção</h2>
                <p> { JSON.stringify( session ) } </p>
                <div>
                    <ul>
                        <li>1</li>
                        <li>2</li>
                        <li>3</li>
                        <li>4</li>
                        <li>5</li>
                        <li>6</li>
                        <li>7</li>
                    </ul>
                </div>
                <div><button onClick={ () => signOut() } type='submit'
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 mx-1 rounded focus:outline-none focus:shadow-outline"
                >Sair</button></div>
            </> ) : ( <>
                <h1>Bem-vindo (a).</h1>
                <button onClick={ () => signIn() }
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 mx-1 rounded focus:outline-none focus:shadow-outline"
                >Entrar</button>
                <button onClick={ () => { console.log( 'cadastrar' ) } } type='submit'
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 mx-1 rounded focus:outline-none focus:shadow-outline"
                >Cadastrar</button>
            </> ) }
        </main>
    )
}

export default Home
