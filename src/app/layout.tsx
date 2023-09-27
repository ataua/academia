import '../styles/globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Agendamento Yoga',
    description: 'Agendamento de aulas e eventos na Casa de Elo e Yoga Mudras.',
    keywords: 'agendamento, yoga, mudras, aulas, eventos, casadeelo',
    creator: 'Atauã Pinali Doederlein <ataua.doederlein@gmail.com>',
    viewport: 'width=device-width, initial-scale=1.0, minimum-scale=1.0, user-scale=no'
}

const RootLayout = ( { children }: { children: React.ReactNode } ) => {
    console.log('Root')
    return (
        <html lang="en">
            <body>
                { children }
            </body>
        </html>
    )
}

export default RootLayout
