import Link from 'next/link';

const About = () => {
    return (
        <>
            <h1>Sobre nós</h1>
            <p>Este site foi desenvolvido exclusivamente para o fluxo de agendamento de aulas das unidades Casa de Elo e Yoga Mudras. O site original póssui mis informações sobre os espaços e sobre a Yoga em geral.</p>
            <p>Para o correto funcionamento desse site, alguns dados do usuário são armazenados. Conheça nossos <Link href="/sobre/termos-de-servico">Termos de Serviço</Link> e nossa <Link href="/sobre/politica-de-privacidade">Política de privacidade.</Link></p>
        </>
    )

}
export default About
