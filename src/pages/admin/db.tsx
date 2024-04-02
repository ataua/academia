import WithAuth from "@/(components)/WithAuth";
import { useToaster, success, danger } from "@/(context)/toasterctx";
import api from "@/(lib)/axios";
import { Button } from "@blueprintjs/core";
import { useEffect, useRef, useState } from "react";
const Loading = await import( "@/(components)/Loading" ).then( res => res.default ) // para evitar o lazy loading, que faz com que o botão 'pisque' enquanto carrega o componente.

const DbContent = () => {
    const { setToast } = useToaster();
    const [ isLoading, setIsLoading ] = useState( [ false, false, false ] );
    const inputRef = useRef<HTMLInputElement>( null );

    const updateDb = async () => {
        setIsLoading( [ true, isLoading[ 1 ], isLoading[ 2 ] ] )
        try {
            const res = await api.client.get( '/_db_/updateDb' )
            setToast( success( 'Banco de dados atualizado com sucesso.' ) )
        } catch ( error ) {
            setToast( danger( 'Erro ao atualizar o banco de dados.' ) )
            console.log( { error } )
        } finally {
            setIsLoading( [ false, isLoading[ 1 ], isLoading[ 2 ] ] )
        }
    };

    const createDb = async () => {
        setIsLoading( [ isLoading[ 0 ], true, isLoading[ 2 ] ] )
        try {
            const res = await api.client.get( '/_db_/createDb' )
            setToast( success( 'Banco de dados (re)criado com sucesso.' ) )
        } catch ( error ) {
            setToast( danger( 'Erro ao (re)criar o banco de dados.' ) )
            console.log( { error } )
        } finally {
            setIsLoading( [ isLoading[ 0 ], false, isLoading[ 2 ] ] )
        }
    };

    const insertDb = async () => {
        setIsLoading( [ isLoading[ 0 ], isLoading[ 1 ], true ] )
        try {
            const file = inputRef.current?.files?.[ 0 ];
            if ( file && file.type == 'text/csv' ) {
                const reader = new FileReader();
                reader.addEventListener( 'load', async () => {
                    const lines = reader.result?.toString().replace( '\r', '' ).split( '\n' );
                    const data = lines?.map( line => {
                        const [ name, whatsapp, email, rawPassword ] = line.replace( '\r', '' ).split( ';' )
                        if ( !name || !whatsapp || !email || !rawPassword ) return;
                        return {
                            name: name?.split( ' ' )[ 0 ],
                            lastName: name?.replace( /^\S*\s(?!.*)?/, '' ),
                            whatsapp,
                            email,
                            rawPassword: rawPassword?.replace( '\r', '' )
                        }
                    } )
                    const res = await api.client.post( '/_db_/insert', data )
                    if ( res.status == 200 ) {
                        setToast( success( 'Arquivo inserido com sucesso.' ) )
                        setIsLoading( [ isLoading[ 0 ], isLoading[ 1 ], false ] )
                    } else {
                        setToast( danger( 'Erro ao inserir o arquivo.' ) )
                        setIsLoading( [ isLoading[ 0 ], isLoading[ 1 ], false ] )
                    }
                } )
                reader.readAsText( file );
                reader.removeEventListener( 'load', () => { } );
            } else {
                setToast( danger( 'Arquivo inválido. Selecione um arquivo .csv' ) )
                setIsLoading( [ isLoading[ 0 ], isLoading[ 1 ], false ] )
            }
        } catch ( error ) {
            setToast( danger( 'Erro ao inserir o arquivo.' ) )
            console.log( { error } )
            setIsLoading( [ isLoading[ 0 ], isLoading[ 1 ], false ] )
        }
    }

    return (
        <div>
            <h1>Database</h1>
            <div className="flex flex-col m-auto gap-4">

                <Button
                    intent='warning'
                    onClick={ updateDb }
                    className='btn'
                    disabled={ isLoading[ 0 ] }
                >
                    { isLoading[ 0 ]
                        ? <Loading size={ 24 } className='mx-auto' />
                        : 'Atualizar o banco de dados'
                    }
                </Button>

                <Button
                    intent='danger'
                    onClick={ createDb }
                    className='btn'
                    disabled={ isLoading[ 1 ] }
                >
                    { isLoading[ 1 ]
                        ? <Loading size={ 24 } className='mx-auto' />
                        : '( Re )criar o banco de dados*'
                    }
                </Button>

                <p className="text-red-600">* CUIDADO, isso irá limpar todos os dados do banco!</p>

                <input type="file" name="file" ref={ inputRef } accept=".csv" />

                <Button
                    intent='primary'
                    onClick={ insertDb }
                    className='btn'
                    disabled={ isLoading[ 2 ] }
                >
                    { isLoading[ 2 ]
                        ? <Loading size={ 24 } className='mx-auto' />
                        : 'Inserir dados no banco de dados'
                    }
                </Button>
            </div>
        </div>
    );
};

const Db = () => (
    <WithAuth role='admin'>
        <DbContent />
    </WithAuth>
)

export default Db
