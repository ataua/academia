import WithAuth from "@/(components)/WithAuth";
import { useToaster, success, danger } from "@/(context)/toasterctx";
import api from "@/(lib)/axios";
import { Button } from "@blueprintjs/core";
import { useState } from "react";
const Loading = await import( "@/(components)/Loading" ).then( res => res.default ) // para evitar o lazy loading, que faz com que o botão 'pisque' enquanto carrega o componente.

const DbContent = () => {
    const { setToast } = useToaster();
    const [ isLoading, setIsLoading ] = useState( [ false, false ] );

    const updateDb = async () => {
        setIsLoading( [ true, isLoading[ 1 ] ] )
        try {
            const res = await api.client.get( '/_db_/updateDb' )
            setToast( success( 'Banco de dados atualizado com sucesso.' ) )
        } catch ( error ) {
            setToast( danger( 'Erro ao atualizar o banco de dados.' ) )
            console.log( { error } )
        } finally {
            setIsLoading( [ false, isLoading[ 1 ] ] )
        }
    };

    const createDb = async () => {
        setIsLoading( [ isLoading[ 0 ], true ] )
        try {
            const res = await api.client.get( '/_db_/createDb' )
            setToast( success( 'Banco de dados (re)criado com sucesso.' ) )
        } catch ( error ) {
            setToast( danger( 'Erro ao (re)criar o banco de dados.' ) )
            console.log( { error } )
        } finally {
            setIsLoading( [ isLoading[ 0 ], false ] )
        }
    };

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
