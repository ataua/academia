const Cadastro = () => {
    const inputs = {
        nome: {
            type: 'text',
            placeholder: 'Nome'
        },
        sobrenome: {
            type: 'text',
            placeholder: 'Sobrenome'
        },
        email: {
            type: 'text',
            placeholder: 'E-mail'
        },
        whatsapp: {
            type: 'text',
            placeholder: 'Fone / WhatsApp'
        },
        senha: {
            type: 'password',
            placeholder: '123456'
        },
        'confirme sua senha': {
            type: 'password',
            placeholder: '******'
        },
        descrição: {
            type: 'textarea',
            placeholder: 'Sobre mim'
        },
    }
    return (
        <form action="" className='m-auto w-[80vw] min-w-[320px] max-w-[]' >
            { Object.entries( inputs ).map( ( [ key, value ] ) => (
                <div key={ key } className="my-2">
                    <label htmlFor={ key }>
                        <p className='capitalize'>{ key }</p>
                        { value.type == 'textarea' ? (
                            <textarea name="key" cols="30" rows="10" placeholder={ value.placeholder } className="form-textarea rounded-md" ></textarea>
                        ) : (
                            <input name={ key } type={ value.type } placeholder={ value.placeholder } className="form rounded-md" />
                        ) }
                    </label>
                </div>
            ) ) }
            <button type="submit">Enviar</button>

        </form>
    )
}

export default Cadastro
