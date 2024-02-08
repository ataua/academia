import { H1, H2, H3 } from "@blueprintjs/core"

const PrivacyPolicy = () => {
    return (
        <div className='max-w-[900px]'>
            <H1> Política de Privacidade</H1>

            <H2>Introdução</H2>

            <p>A <b>Casa de Elo Espaço de Yoga</b> está comprometida em proteger a privacidade de seus usuários. Esta Política de Privacidade descreve como coletamos, usamos e compartilhamos informações sobre você quando você usa nosso site, <b>https://agendamento-yoga.vercel.app</b>.</p>

            <H2>Coleta de Informações</H2>

            <p>Coletamos as seguintes informações sobre você quando você usa nosso site:</p>
            <ul className='list-disc mx-4'>
                <li>
                    <b>Informações de contato</b>: seu nome, endereço de e-mail e número de telefone.
                </li>
                <li>
                    <b>Informações de uso</b>: informações sobre como você usa nosso site, como as páginas que você visita e os links em que clica.
                </li>
                <li>
                    <b>Informações de localização</b>: sua localização aproximada, conforme obtida do seu dispositivo.
                </li>
            </ul>

            <H2>Uso de Informações</H2>

            <p>Usamos as informações que coletamos para:</p>
            <ul className='list-disc mx-4'>
                <li>
                    <b>Fornecer o serviço</b>: usamos suas informações de contato para fornecer o serviço que você solicitou, como agendar uma aula ou fazer uma compra.
                </li>
                <li>
                    <b>Aprimorar o serviço</b>: usamos suas informações de uso para melhorar nosso site e nossos serviços.
                </li>
                <li>
                    <b>Comunicação</b>: usamos suas informações para nos comunicar com você sobre o serviço ou sobre promoções e ofertas especiais.
                </li>
            </ul>

            <H2>Compartilhamento de Informações</H2>

            <p>Podemos compartilhar suas informações com terceiros nas seguintes circunstâncias:</p>
            <ul className='list-disc mx-4'>
                <li>
                    <b>Fornecedores de serviços</b>: podemos compartilhar suas informações com nossos fornecedores de serviços, que nos ajudam a fornecer o serviço.
                </li>
                <li>
                    <b>Parceiros de negócios</b>: podemos compartilhar suas informações com nossos parceiros de negócios, que nos ajudam a promover nossos serviços.
                </li>
                <li>
                    <b>Requisitos legais</b>: podemos compartilhar suas informações se formos obrigados a fazê-lo por lei ou para cumprir uma ordem judicial.
                </li>
            </ul>

            <H2>Cookies e tecnologias semelhantes</H2>

            <p>Usamos cookies e tecnologias semelhantes para coletar informações sobre você quando você usa nosso site. Cookies são pequenos arquivos de texto que são armazenados no seu computador. Podemos usar cookies para:</p>

            <ul className='list-disc mx-4'>
                <li>
                    Reconhecer você quando você retornar ao nosso site.
                </li>
                <li>
                    Lembrar suas preferências.
                </li>
                <li>
                    Medir o tráfego no nosso site.
                </li>
            </ul>

            <H2>Segurança</H2>

            <p>Tomamos medidas de segurança para proteger suas informações contra acesso não autorizado, uso ou divulgação. Essas medidas incluem:</p>

            <ul className='list-disc mx-4'>
                <li>
                    Acesso restrito a suas informações.
                </li>
                <li>
                    Segurança física e eletrônica.
                </li>
                <li>
                    Processamento de dados seguro.
                </li>
            </ul>

            <H2>Seus Direitos</H2>

            <p>Você tem os seguintes direitos em relação às suas informações:</p>

            <ul className='list-disc mx-4'>
                <li>
                    <b>Acesso</b>: você tem o direito de acessar suas informações.
                </li>
                <li>
                    <b>Correção</b>: você tem o direito de corrigir quaisquer informações imprecisas ou incompletas sobre você.
                </li>
                <li>
                    <b>Exclusão</b>: você tem o direito de excluir suas informações.
                </li>
                <li>
                    <b>Oposição</b>: você tem o direito de se opor ao processamento de suas informações.
                </li>
                <li>
                    <b>Portabilidade</b>: você tem o direito de receber suas informações em um formato estruturado, de uso comum e legível por máquina.
                </li>
            </ul>

            <p>Para exercer esses direitos, entre em contato conosco usando as informações de contato fornecidas abaixo.</p>

            <H2>Alterações nesta Política de Privacidade</H2>

            <p>Podemos atualizar esta Política de Privacidade a qualquer momento. A versão mais recente da Política de Privacidade estará sempre disponível em nosso site.</p>

            <H2>Contato</H2>

            <p>Se você tiver alguma dúvida sobre esta Política de Privacidade, entre em contato conosco usando as seguintes informações:</p>

            <div className="flex flex-col text-start p-4 rounded-md bg-[#fffa]">
                <ul>
                    <li>
                        <b>Casa de Elo Espaço de Yoga</b>
                    </li>
                    <li>
                        <b>Responsável: </b>Eloir Rocha
                    </li>
                    <li>
                        <b>Endereço: </b>R. Estanislau Marks, 175 - Mossunguê, Curitiba - PR, 81200-090</li>
                    <li>
                        <b>Fone / WhatsApp: </b>41 99625-3935
                    </li>
                    <li>
                        <b>E-mail: </b><a href="mailto:eloirrocha@hotmail.com">eloirrocha@hotmail.com</a>
                    </li>
                </ul>
            </div>
        </div >
    )
}

export default PrivacyPolicy
