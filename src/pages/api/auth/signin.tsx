import { signIn, useSession } from "next-auth/react"

const SignIn = () => {
    // const { data: session } = useSession()
    // if ( session?.user ) {
    //     return window.location.href = '/cadastro'
    // }

    const handleSignIn = ( e ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        const credentials = Object.fromEntries( formData )
        // await signIn( 'credentials', credentials, '/' )
        console.log( credentials )
    }

    return <>
        <form>
            <input type="text" name='email' />
            <input type="password" name='password' />
            <button onClick={ handleSignIn }> Signin </button>
            <button onClick={ () => signIn( 'google' ) }> Signin com Google </button>
        </form >
    </>
}
export default SignIn
