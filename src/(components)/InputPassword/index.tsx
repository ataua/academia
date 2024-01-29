import { Button, Icon, InputGroup } from "@blueprintjs/core"
import { useState } from "react"
import { TbEye, TbEyeClosed } from "react-icons/tb"

const Visibility = ( { onClick, className }: { onClick: () => void, className: string } ) => {
    const [ open, setOpen ] = useState( false )
    const handleOnClick = () => {
        setOpen( !open )
        onClick()
    }

    return (
        <Button
            onClick={ handleOnClick }
            icon={ open ? <TbEye size={ 28 } className='text-b1' /> : <TbEyeClosed size={ 28 } className='text-red-500' /> }
            className='!bg-transparent !border-0 !outline-0'
        />
    )
}

const InputPassword = ( { name, autoComplete, placeholder, className }: { name: string, autoComplete?: string, placeholder?: string, className?: string } ) => {
    const [ pwdType, setPwdType ] = useState( 'password' )
    const handleClick = () => {
        setPwdType( pwdType === 'password' ? 'text' : 'password' )
    }

    return ( <div className='flex flex-row gap-2'>
        <input
            name={ name }
            type={ pwdType }
            autoComplete={ autoComplete }
            placeholder={ placeholder }
            className={ className }
        />
        <Visibility onClick={ handleClick } className='!cursor-pointer !p-8' />
    </div> )
}
export default InputPassword
