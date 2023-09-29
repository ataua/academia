import { useSession } from "next-auth/react"
import Cadastro from "./cadastro"
import Logon from "./logon"
import { useRouter } from "next/router"

const Home = () => {
    const { data: session } = useSession()
    const router = useRouter()
    // if ( !session ) {
    //     router.push( '/login' )
    // }
    return (
        <main>
            <h1>Bem-vindo (a).</h1>
            <h2>Escolha sua opção</h2>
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

        </main> )
}
export default Home
