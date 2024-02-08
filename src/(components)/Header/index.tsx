import Image from 'next/image'
import DefaultUserImage from '@public/assets/images/default_profile.jpg'
import Om from '@public/assets/images/om.jpg'
import { useSession } from 'next-auth/react'
import { H1 } from '@blueprintjs/core'

const Header = () => {
    const { data: session } = useSession()

    return (
        <header className='pb-[4px] h-[124px] bg-gradient-to-br from-b1 to-slate-400 fixed top-0 z-10'>
            <ul className="p-4 w-full flex gap-8 list-none items-center">
                <li className="hidden sm:inline-flex content-center items-center w-[80px] grow-0">
                    <Image
                        src={ Om }
                        width={ 80 }
                        height={ 80 }
                        alt="logo"
                        className={ `rounded-md shrink-0 ` }
                        priority
                    />
                </li>

                <li className='flex flex-col w-fit whitespace-nowrap grow text-center content-center min-h-[80px]'>
                    <H1 className='!text-a1'>Agendamento Yoga</H1>
                    <small className='text-a1 font-bold'>Casa de Elo / Yoga Mudras</small>
                </li>

                <li className="hidden sm:flex gap-8 items-center ml-auto mr-6">
                    { session?.user?.id &&
                        <Image
                            src={ session?.user?.imageId ? `${ process.env.NEXT_PUBLIC_API_URL }/images/${ session?.user?.imageId }` : DefaultUserImage }
                            width={ 80 }
                            height={ 80 }
                            alt={ session?.user?.name || 'Imagem do usuário' }
                            priority
                            className='w-[80px] h-[80px] max-h-[80px] max-w-[80px] object-cover rounded-full drop-shadow-[2px_3px_0_rgb(255_165_0)]'
                        />
                    }
                </li>
            </ul>

            <div className='h-[4px] bg-a2 w-screen' />
        </header>
    )
}

export default Header
