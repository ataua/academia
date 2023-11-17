import { ToastProps } from "@blueprintjs/core";
import { createContext, useContext } from 'react';

export interface IToast extends ToastProps {
    key?: number;
}

export const ToasterCtx = createContext<{
    setToast: ( toast: IToast ) => void
}>( {
    setToast: ( toast: IToast ) => { },
} );

export const useToaster = () => useContext( ToasterCtx )
