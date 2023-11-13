'use client'
import { OverlayToaster, Position, Toast, ToastProps } from "@blueprintjs/core";
import { createContext, useContext, useEffect, useState } from 'react';

const MAX_TOASTS = 4

export interface IToast extends ToastProps {
    key?: number;
}

export const ToasterCtx = createContext<{
    setToast: ( toast: IToast ) => void
}>( {
    setToast: ( toast: IToast ) => { },
} );

export const useToaster = () => useContext( ToasterCtx )

const ToasterContext = ( { children }: { children: React.ReactNode } ) => {
    const [ toasts, setToasts ] = useState<IToast[]>( [] )
    const [ isClient, setIsClient ] = useState( false );

    const setToast = ( toast: IToast ) => {
        const key = Date.now()
        const newToasts = [ ...toasts, { ...toast, key } ]
        if(newToasts.length > MAX_TOASTS){
            newToasts.shift()
        }
        setToasts( newToasts )
    }

    useEffect( () => {
        setIsClient( true );
    }, [] );

    return isClient ? (
        <ToasterCtx.Provider value={ { setToast } }>
            { children }
            <OverlayToaster
                className='recipe-toaster absolute'
                position={ Position.BOTTOM }
            >
                { toasts.map( toast => <Toast { ...toast } key={ toast.key } timeout={ 4500 } onDismiss={ () => setToasts( prev => prev.filter( t => t.key != toast.key ) ) } /> ) }
            </OverlayToaster>
        </ToasterCtx.Provider>
    ) : null
}

export default ToasterContext
