'use client'

import Loading from "@/components/Loading"
import Header from '@/components/Header/index';

import { Suspense } from "react"

const Resources = () => {
    return ( <>
        <Header />
        {/* <Suspense fallback={ <Loading /> }  > */ }
        <h1>Recursos</h1>
        <p>Utilize esses recursos para praticar em casa. Sugestões de novos recursos são bem-vindos, encaminhe para o WhatsApp ... ou para o e-mail ...</p>
        <h2>Áudios</h2>
        <ul>
            <li>1</li>
            <li>2</li>
            <li>3</li>
        </ul>
        <h2>Vídeos</h2>
        <ul>
            <li>1</li>
            <li>2</li>
            <li>3</li>
        </ul>
        <h2>Textos</h2>
        <ul>
            <li>1</li>
            <li>2</li>
            <li>3</li>
        </ul>
        <h2>Links</h2>
        <ul>
            <li>1</li>
            <li>2</li>
            <li>3</li>
        </ul>
        {/* </Suspense> */ }
    </> )
}

export default Resources