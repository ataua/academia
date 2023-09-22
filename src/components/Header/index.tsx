import { useSession, signIn, signOut } from 'next-auth/react'
import Image from 'next/image'
import Om from '@public/assets/images/om.jpg'

const Header = () => {
    const { data: session } = useSession();

    const handleSignin = () => {
        signIn();
    };

    const handleSignout = () => {
        signOut();
    };

    return (
        <header className="w-100 display-flex flex-row gap-5">

            <div className="m-auto">
                <a href="#">
                    <Image
                        src={ Om }
                        width={ 50 }
                        height={ 50 }
                        alt="logo"
                    // layout="fixed"
                    // className="contain center"
                    // priority
                    />
                </a>
            </div>

            <div>
                <a href="#">About</a>
            </div>

            <div>
                { session ? (
                    <button onClick={ session ? handleSignout : handleSignout } className="btn-signin">
                        Sign out
                    </button>
                ) : (
                    <button onClick={ handleSignin } className="btn-signin">
                         Sign in
                    </button>
                ) }
            </div>
        </header>
    )
}

export default Header
