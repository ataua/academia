import Link from 'next/link';
import Logo_h from '@public/assets/images/logo_h.png'
import Image from 'next/image';
import { H1 } from '@blueprintjs/core';

const About = () => {
    return (
        <div className="w-full px-4">
            <H1>Sobre nós</H1>
            <p>Este site foi desenvolvido para o fluxo de agendamento de aulas das unidades da Academia. O site original possui mais informações sobre os espaços e sobre a Academia em geral.</p>
            <div className="w-full mt-6">
                <Image
                    src={ Logo_h }
                    alt='Logotipo Academia'
                    width={ 600 }
                    height={ 200 }
                    className="mx-auto my-6"
                    priority
                />
                <p className='mx-auto my-8 text-b1 text-center w-full'><Link href="#" target='_blank'>Academia</Link></p>
            </div>
            <p>Para o correto funcionamento desse site, alguns dados do usuário são armazenados. Conheça nossos <Link className='text-b1' href="/sobre/termos-de-servico">Termos de Serviço</Link> e nossa <Link className='text-b1' href="/sobre/politica-de-privacidade">Política de privacidade.</Link></p>
            <br />
            <p>Desenvolvido por Atauã P Doederlein. Se você encontrou algum erro, ou se tem alguma sugestão para melhorar o site, mande um e-mail para <Link className='text-b1' href="mailto:ataua.doederlein@gmail.com">ataua.doederlein@gmail.com</Link></p>
            <br />
            <p>Copyright © 2025. Todos os direitos reservados.</p>
        </div>
    )

}
export default About
