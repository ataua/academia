const Asana = await import( `@public/assets/images/yoga/${ Math.floor( Math.random() * 22 ) + 1 }.png` )

import { useState } from 'react';
import Login from '../Login';

const Welcome = ( { user = { name: '' } } ) => {
    const [ option, setOption ] = useState<string>( '' )

    // console.log( JSON.stringify( user ) )

    return <>
        <style jsx>{ `
                .masked {
                    mask: url(${ Asana.default.src });
                }
            `}</style>
        <h1>Casa de Elo / Yoga Mudras</h1>
        <h2>Seja bem-vindo(a)</h2>
        {
            option === '' &&
            <>
                <p>Escolha uma opção abaixo:</p>
                <div className='flex flex-row w-100 gap-2 p-2'>
                    <button className='p-2 text-white bg-blue-500 rounded-md hover:bg-blue-400' onClick={ () => setOption( 'login' ) }>Entrar</button>
                    <button className='p-2 text-white bg-blue-500 rounded-md hover:bg-blue-400' onClick={ () => setOption( 'signin' ) }>Novo usuário</button>
                </div>
                <div className={ `mt-auto bg-gradient-to-b from-orange-600 to-amber-400 via-sky-400 masked w-[450px] h-[450px]` } ></div>
            </>
        }
        { option === 'login' && <Login /> }
        {
            option === 'signin' && <p>signin</p>
        }
    </>

}

export default Welcome
