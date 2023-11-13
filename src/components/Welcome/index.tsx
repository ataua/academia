import { useEffect, useState } from 'react';
import { signIn } from 'next-auth/react';

import Login from '../Login';
import NewUser from '../NewUser';

const Welcome = () => {
    const [ option, setOption ] = useState<string>( '' )
    const [ image, setImage ] = useState<string>( '' )

    useEffect( () => {
        // Download dinâmico no lado cliente para evitar conflito entre a imagem carregada no servidor e a carregada no cliente.
        import( `@public/assets/images/yoga/${ Math.floor( Math.random() * 22 ) + 1 }.png` )
            .then( res => { setImage( res.default.src ) } )
    }, [] )

    return <>
        <h1>Casa de Elo / Yoga Mudras</h1>
        <h2>Seja bem-vindo(a)</h2>
        <div className='flex flex-row w-100 gap-2 p-2'>

            <button
                className='btn'
                onClick={ () => setOption( 'login' ) }
            >Entrar</button>

            <button
                className='btn'
                onClick={ () => setOption( 'signin' ) }
            >Novo usuário</button>

            {/* <button
                onClick={ () => signIn( 'google', {}, '/' ) }
                className="btn hover:bg-white hover:text-blue-500"
            > Signin com Google </button> */}

        </div>
        { option === '' && (
            <div className={ `masked mt-auto bg-gradient-to-b from-orange-600 to-amber-400 via-sky-400 w-[450px] h-[450px]` } >
                <style jsx>{ `
                        .masked {
                            mask-image: url( ${ image } );
                        }
                    `}</style>
            </div>
        ) }
        { option === 'login' && <Login /> }
        { option === 'signin' && <NewUser /> }
    </>
}

export default Welcome
