import Registration from "@/components/Registration";
import { useUser, defaultUser } from "@/context/UserContext";

const Signin = () => {
    const { user, setUser } = useUser()

    const handleCreate = ( e: React.FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        const userData = Object.fromEntries( formData )

        // TODO: validações

        fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users/`, {
            method: 'POST',
            headers: { "Content-Type": "application/json; charset=UTF-8" },
            body: JSON.stringify( userData )
        } )
            .then( data => data.json() )
            .then( user => setUser( user ) )
    }

    const handleUpdate = ( e: React.FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        const userData = Object.fromEntries( formData )
        // TODO: validações
        


        fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users/${ user.id }/`, {
            method: 'PATCH',
            headers: { "Content-Type": "application/json; charset=UTF-8" },
            body: JSON.stringify( { ...user, ...userData } )
        } )
            .then( data => data.json() )
            .then( user => setUser( user ) )
    }

    return (
        user
            ? <Registration user={ user } handleSubmit={ handleUpdate } />
            : <Registration user={ defaultUser } handleSubmit={ handleCreate } />
    )
}

export default Signin
