"use client";
import { OverlayToaster, Position, Toast } from "@blueprintjs/core";
import { useCallback, useEffect, useState } from 'react';
import { IToast, ToasterCtx } from "./toasterctx";

const MAX_TOASTS = 4

const ToasterContext = ( { children }: { children: React.ReactNode } ) => {
    const [ toasts, setToasts ] = useState<IToast[]>( [] )
    const [ isClient, setIsClient ] = useState( false );

    const setToast = useCallback( ( toast: IToast ) => {
        toast.key = toast.key ?? Date.now()
        if ( !toasts.some( t => t.key === toast.key ) ) {
            const newToasts = [ ...toasts, toast ]
            if ( newToasts.length > MAX_TOASTS ) {
                newToasts.shift()
            }
            setToasts( newToasts )
        }
    }, [ toasts ] )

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
                { toasts.map( toast => <Toast
                    key={ toast.key }
                    timeout={ 4500 }
                    onDismiss={ () => setToasts( prev => prev.filter( t => t.key != toast.key ) ) }
                    { ...toast }
                /> ) }
            </OverlayToaster>
        </ToasterCtx.Provider>
    ) : null
}

export default ToasterContext
