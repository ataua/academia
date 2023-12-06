import { useToaster } from "@/(context)/toasterctx";
import axios from "axios"
import Image from "next/image";
import { Dispatch, SetStateAction, useRef, useState } from "react"

const ImageForm = (
    {
        title,
        label,
        show,
        width = 0,
        height = 0,
        setImageId,
    }: {
        title: string,
        label: string,
        show: boolean,
        setImageId: Dispatch<SetStateAction<number | undefined>>,
        width: number,
        height: number
    }
) => {
    const imageForm = useRef<HTMLFormElement | null>( null )
    const [ objectURL, setObjectURL ] = useState<string>( '' );
    const { setToast } = useToaster()

    const handleChange = ( event: React.ChangeEvent<HTMLInputElement> ) => {
        event.preventDefault();
        if ( event.target.files && event.target.files[ 0 ] ) {
            const i = event.target.files[ 0 ];
            setObjectURL( URL.createObjectURL( i ) );
        }
        console.log( imageForm.current )
        if ( !imageForm.current ) return null
        const formData = new FormData( imageForm.current )
        formData.append( 'name', title )
        axios.post(
            `${ process.env.NEXT_PUBLIC_API_URL }/images`,
            formData,
            { headers: { 'Content-Type': 'multipart/form-data' } }
        )
            .then( ( { data } ) => setImageId( data ) )
            .catch( ( error ) => {
                console.log( error )
                setToast( {
                    message: 'Erro ao criar imagem.',
                    intent: 'danger',
                    icon: 'warning-sign',
                    key: Date.now()
                } )
            } )
    }

    return (
        <>
            { show && objectURL && (
                <Image
                    alt='uploaded image'
                    src={ objectURL }
                    width={ width ?? 400 }
                    height={ height ?? 200 }
                    className='object-cover mx-auto mb-6'
                />
            ) }
            <form
                ref={ imageForm }
                className='flex flex-col gap-2 w-full'
            >
                <label className='w-full flex flex-row gap-6' htmlFor='image'>
                    <span className='min-w-[150px]'>{ label }</span>
                    <input
                        name='image'
                        type="file"
                        className="form rounded-md w-100"
                        accept="image/webp, image/png, image/jpg"
                        onChange={ handleChange }
                    />
                </label>
            </form>
        </>
    )
}

export default ImageForm
