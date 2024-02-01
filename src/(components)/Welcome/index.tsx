import { useEffect, useState } from 'react';
import Login from '@/(components)/Login';
import NewUser from '@/(components)/NewUser';
import { Button, H2 } from '@blueprintjs/core';
import Asanas from '../Asanas';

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
        <H2>Seja bem-vindo(a)</H2>
        <div className='flex flex-row w-100 gap-6 p-2 justify-center'>

            <Button
                className='btn'
                intent='primary'
                onClick={ () => setOption( 'login' ) }
            >Entrar</Button>

            <Button
                className='btn'
                intent='danger'
                onClick={ () => setOption( 'signin' ) }
            >Novo usuário</Button>

            {/* <Button
                onClick={ () => signIn( 'google', {}, '/' ) }
                className="btn hover:bg-white hover:text-blue-500"
            > Signin com Google </Button> */}

        </div>
        { option === '' && ( <Asanas /> ) }
        { option === 'login' && <Login /> }
        { option === 'signin' && <NewUser /> }
    </>
}

export default Welcome
