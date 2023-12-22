import Link from 'next/link';
import Logo_h from '@public/assets/images/logo_h.png'
import Image from 'next/image';
import { H1 } from '@blueprintjs/core';

const About = () => {
    return (
        <div className="w-full px-4">
            <H1>Sobre nós</H1>
            <p>Este site foi desenvolvido exclusivamente para o fluxo de agendamento de aulas das unidades Casa de Elo e Yoga Mudras. O site original póssui mais informações sobre os espaços e sobre a Yoga em geral.</p>
            <div className="w-full mt-6">
                <Image
                    src={ Logo_h }
                    alt='Logotipo Casa de Elo'
                    width={ 600 }
                    height={ 200 }
                    className="mx-auto my-6"
                    priority
                />
                <p className='mx-auto my-8 text-blue-400 hover:text-blue-200 text-center w-full'><a href="https://casa-de-elo.com.br">Casa de Elo</a></p>
            </div>
            <p>Para o correto funcionamento desse site, alguns dados do usuário são armazenados. Conheça nossos <Link href="/sobre/termos-de-servico">Termos de Serviço</Link> e nossa <Link href="/sobre/politica-de-privacidade">Política de privacidade.</Link></p>
        </div>
    )

}
export default About
