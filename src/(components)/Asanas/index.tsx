import { useEffect, useState } from "react"

const Asanas = () => {
    const [ image, setImage ] = useState<string>( '' )

    useEffect( () => {
        // Download dinâmico no lado cliente para evitar conflito entre a imagem carregada no servidor e a carregada no cliente.
        import( `@public/assets/images/yoga/${ Math.floor( Math.random() * 22 ) + 1 }.png` )
            .then( res => { setImage( res.default.src ) } )
    }, [] )

    return (
        <div className={ `masked mt-auto bg-gradient-to-b from-orange-600 to-amber-400 via-sky-400 w-[450px] h-[450px]` } >
            <style jsx>{ `
            .masked {
                mask-image: url( ${ image } );
            }
        `}</style>
        </div>
    )
}

export default Asanas
