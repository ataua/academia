import { IconName, Intent, ToastProps } from "@blueprintjs/core";
import { createContext, useContext } from 'react';

export interface IToast extends ToastProps {
    key?: number;
}

export const danger = ( msg: string ) => ( {
    message: msg,
    intent: 'danger' as Intent,
    icon: 'error' as IconName,
    key: ( () => Date.now() )()
} )

export const warn = ( msg: string ) => ( {
    message: msg,
    intent: 'warn' as Intent,
    icon: 'warning-sign' as IconName,
    key: ( () => Date.now() )()
} )

export const success = ( msg: string ) => ( {
    message: msg,
    intent: 'success' as Intent,
    icon: 'tick' as IconName,
    key: ( () => Date.now() )()
} )

export const ToasterCtx = createContext<{
    setToast: ( toast: IToast ) => void
}>( {
    setToast: () => { },
} );

export const useToaster = () => useContext( ToasterCtx )
