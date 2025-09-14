import { H1, H2, H3 } from "@blueprintjs/core"

const ServiceTerms = () => {
    return (
        <div className='max-w-[900px]'>
            <H1>Termos de Servico</H1>

            <H2>Introdução</H2>

            <p>A <b>Academia</b> oferece um serviço de agendamento de aulas de academia online. Estes Termos de Serviço regem o uso do site <b>Agendamento Academias</b> e do serviço de agendamento de aulas.</p>

            <H2>Serviços oferecidos pelo site</H2>

            <p>O site <b>Agendamento Academias</b> oferece os seguintes serviços:</p>

            <ul className="list-disc mx-4 text-base">
                <li>Agendamento de aulas: os usuários podem agendar aulas online, de acordo com sua disponibilidade e preferências.</li>
                <li>Informações sobre a academia: os usuários podem encontrar informações sobre a academia, como horários de funcionamento, localização e contatos.</li>
                <li>Notícias e eventos: os usuários podem acompanhar as notícias e eventos da academia.</li>
            </ul>

            <H2>Aceitação</H2>

            <p>Ao se cadastrar no site, você concorda em cumprir estes Termos de Serviço. Se você não concordar com estes Termos de Serviço, você não poderá usar o site ou o serviço de agendamento de aulas.</p>

            <H2>Alterações</H2>

            <p>Podemos alterar estes Termos de Serviço a qualquer momento. As alterações entrarão em vigor assim que forem publicadas no site.</p>

            <H2>Uso do Site</H2>

            <p>Você pode usar o site apenas para fins lícitos. Você não pode usar o site para:</p>

            <ul className="list-disc mx-4 text-base">
                <li>Publicar ou transmitir conteúdo que seja ilegal, prejudicial, ofensivo ou difamatório.</li>
                <li>Violar os direitos de propriedade intelectual de terceiros.</li>
                <li>Enviar spam ou outras mensagens não solicitadas.
                    Interferir no uso do site por outros usuários.</li>
            </ul>

            <H2>Conta</H2>

            <p>Você é responsável pela segurança de sua conta e senha. Você não deve compartilhar sua conta ou senha com terceiros.</p>

            <H2>Cancelamento</H2>

            <p>Você pode cancelar sua conta a qualquer momento. Para cancelar sua conta, entre em contato conosco usando as informações de contato fornecidas abaixo.</p>

            <H2>Responsabilidade</H2>

            <p>Não nos responsabilizamos por qualquer perda ou dano que você possa sofrer como resultado do uso do site ou do serviço de agendamento de aulas.</p>

            <H2>Lei Aplicável</H2>

            <p>Estes Termos de Serviço serão regidos e interpretados de acordo com as leis do Brasil.</p>

            <br /><hr /><br />

            <H2>Contato</H2>

            <p>Se você tiver alguma dúvida sobre estes Termos de Serviço, entre em contato conosco usando as seguintes informações:</p>
            <div className="flex flex-col text-start p-4 rounded-md bg-[#fffa]">
                <H3>Academia</H3>
                <p>Endereço: ...</p>
                <p>Telefone / WahtsApp: 00 98877-6655</p>
                <p>E-mail: <a href="mailto:todo@mail.com.com">todo@email.com</a></p>
            </div>
        </div>
    )
}

export default ServiceTerms
