import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter( { subsets: [ 'latin' ] } )

export const metadata: Metadata = {
    title: 'Agendamento Yoga',
    description: 'Agendamento de aulas e eventos na Casa de Elo e Yoga Mudras.',
}

const RootLayout = ( { children }: { children: React.ReactNode } ) => {
    return (
        <html lang="en">
            <body className={ inter.className }>
                <div>
                    <h1>Teste</h1>
                </div>
                { children }
            </body>
        </html>
    )
}

export default RootLayout
