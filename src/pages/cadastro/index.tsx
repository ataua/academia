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
        <form action="" >
            { Object.entries( inputs ).map( ( [ key, value ] ) => (
                <div key={ key } className='my-2 mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                    <label className='capitalize block pt-3 w-100' htmlFor={ key }>
                        { key }
                    </label>
                    {
                        value.type == 'textarea' ? (
                            <textarea name="key" cols={ 30 } rows={ 10 } placeholder={ value.placeholder } className="form-textarea rounded-md w-100" ></textarea>
                        ) : (
                            <input name={ key } type={ value.type } placeholder={ value.placeholder } className="form rounded-md w-100" />
                        )
                    }
                </div >
            ) )
            }
            <button type="submit">Enviar</button>

        </form >
    )
}

export default Cadastro
