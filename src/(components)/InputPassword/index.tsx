import { Button, Icon, InputGroup } from "@blueprintjs/core"
import { useState } from "react"
import { TbEye, TbEyeClosed } from "react-icons/tb"

const Visibility = ( { onClick }: { onClick: () => void } ) => {
    const [ open, setOpen ] = useState( false )
    const handleOnClick = () => {
        setOpen( !open )
        onClick()
    }

    return (
        <Button
            onClick={ handleOnClick }
            icon={ open ? <TbEye size={ 28 } className='text-b1' /> : <TbEyeClosed size={ 28 } className='text-red-500' /> }
            className='!shadow-none !border-none !outline-none !bg-transparent'
        />
    )
}

const InputPassword = ( { name, autoComplete, placeholder, className }: { name: string, autoComplete?: string, placeholder?: string, className?: string } ) => {
    const [ pwdType, setPwdType ] = useState( 'password' )
    const handleClick = () => {
        setPwdType( pwdType === 'password' ? 'text' : 'password' )
    }

    return ( <div className='flex flex-row gap-2 w-full'>
        <input
            name={ name }
            type={ pwdType }
            autoComplete={ autoComplete }
            placeholder={ placeholder }
            className={ `!w-full ${ className }` }
        />
        <Visibility onClick={ handleClick } />
    </div> )
}
export default InputPassword
