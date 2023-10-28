import { useState } from 'react';

import Login from '../Login';

const Asana = await import( `@public/assets/images/yoga/${ Math.floor( Math.random() * 22 ) + 1 }.png` )


const Welcome = () => {
    const [ option, setOption ] = useState<string>( '' )

    return <>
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
                <div className={ `masked mt-auto bg-gradient-to-b from-orange-600 to-amber-400 via-sky-400 w-[450px] h-[450px]` } >
                    <style jsx>{ `
                        .masked {
                            mask-image: url( ${ Asana.default.src } );
                        }
                    `}</style>
                </div>
            </>
        }
        { option === 'login' && <Login /> }
        {
            option === 'signin' && <p>signin</p>
        }
    </>
}

export default Welcome
