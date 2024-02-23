import Loading from "@/(components)/Loading";
import WithAuth from "@/(components)/WithAuth";
import { useToaster, success, danger } from "@/(context)/toasterctx";
import api from "@/(lib)/axios";
import { Button } from "@blueprintjs/core";
import { useState } from "react";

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
            setIsLoading( [ true, isLoading[ 1 ] ] )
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

                { isLoading[ 0 ]
                    ? <Loading size={ 50 } className='mx-auto my-4' />
                    : <Button
                        intent='warning'
                        text='Atualizar o banco de dados'
                        onClick={ updateDb }
                        className='btn'
                    />
                }

                { isLoading[ 1 ]
                    ? <Loading size={ 50 } className='mx-auto my-4' />
                    : <Button
                        text='(Re)criar o banco de dados*'
                        intent='danger'
                        onClick={ createDb }
                        className='btn'
                    />
                }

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
