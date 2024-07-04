import WithAuth from "@/(components)/WithAuth";
import { useToaster, success, danger } from "@/(context)/toasterctx";
import api from "@/(lib)/axios";
import { IFullEvent, IFullStudio, IFullUser } from "@/(types)/models";
import { Button } from "@blueprintjs/core";
import { useRef, useState } from "react";
import jsonexport from 'jsonexport';
import getDateTime from "@/(lib)/getdatetime";

const Loading = await import("@/(components)/Loading").then(res => res.default) // para evitar o lazy loading, que faz com que o botão 'pisque' enquanto carrega o componente.

interface IDb {
    users?: IFullUser[];
    events?: IFullEvent[];
    studios?: IFullStudio[];
}

const DbContent = () => {
    const { setToast } = useToaster();
    const [isLoading, setIsLoading] = useState([false, false, false, false]);
    const inputRef = useRef<HTMLInputElement>(null);
    const dateRef = useRef<HTMLInputElement>(null);
    const exportRef = useRef<HTMLFormElement>(null)

    // const updateDb = async () => {
    //     setIsLoading([true, isLoading[1], isLoading[2], isLoading[3]])
    //     try {
    //         const res = await api.client.get('/_db_/updateDb')
    //         setToast(success('Banco de dados atualizado com sucesso.'))
    //     } catch (error) {
    //         setToast(danger('Erro ao atualizar o banco de dados.'))
    //         console.log({ error })
    //     } finally {
    //         setIsLoading([false, isLoading[1], isLoading[2], isLoading[3]])
    //     }
    // };

    // const createDb = async () => {
    //     setIsLoading([isLoading[0], true, isLoading[2], isLoading[3]])
    //     try {
    //         const res = await api.client.get('/_db_/createDb')
    //         setToast(success('Banco de dados (re)criado com sucesso.'))
    //     } catch (error) {
    //         setToast(danger('Erro ao (re)criar o banco de dados.'))
    //         console.log({ error })
    //     } finally {
    //         setIsLoading([isLoading[0], false, isLoading[2], isLoading[3]])
    //     }
    // };

    // const insertDb = async () => {
    //     setIsLoading([isLoading[0], isLoading[1], true])
    //     try {
    //         const file = inputRef.current?.files?.[0];
    //         if (file && file.type == 'text/csv') {
    //             const reader = new FileReader();
    //             reader.addEventListener('load', async () => {
    //                 const lines = reader.result?.toString().replace('\r', '').split('\n');
    //                 const data = lines?.map(line => {
    //                     const [name, whatsapp, email, rawPassword] = line.replace('\r', '').split(';')
    //                     if (!name || !whatsapp || !email || !rawPassword) return;
    //                     return {
    //                         name: name?.split(' ')[0],
    //                         lastName: name?.replace(/^\S*\s(?!.*)?/, ''),
    //                         whatsapp,
    //                         email,
    //                         rawPassword: rawPassword?.replace('\r', '')
    //                     }
    //                 })
    //                 const res = await api.client.post('/_db_/insert', data)
    //                 if (res.status == 200) {
    //                     setToast(success('Arquivo inserido com sucesso.'))
    //                     setIsLoading([isLoading[0], isLoading[1], false])
    //                 } else {
    //                     setToast(danger('Erro ao inserir o arquivo.'))
    //                     setIsLoading([isLoading[0], isLoading[1], false])
    //                 }
    //             })
    //             reader.readAsText(file);
    //             reader.removeEventListener('load', () => { });
    //         } else {
    //             setToast(danger('Arquivo inválido. Selecione um arquivo .csv'))
    //             setIsLoading([isLoading[0], isLoading[1], false])
    //         }
    //     } catch (error) {
    //         setToast(danger('Erro ao inserir o arquivo.'))
    //         console.log({ error })
    //         setIsLoading([isLoading[0], isLoading[1], false])
    //     }
    // }

    const exportDb = async (format: 'csv' | 'json') => {
        const formData = new FormData(exportRef.current!)
        if (!Array.from(formData.entries()).length) {
            setToast(danger("Selecione ao menos uma opção para exportação"))
            return
        }
        const exportData: Record<string, string[]> = {};
        formData.forEach((value, key) => {
            if (exportData[key]) {
                exportData[key].push(value as string);
            } else {
                exportData[key] = [value as string];
            }
        });
        const { data } = await api.client.post<IDb>(`/_db_/export`, {
            options: exportData.options
        })
        if (format == 'json') {
            const jsonData = JSON.stringify(data, null, 2)
            const blob = new Blob([jsonData], { type: 'application/json' })
            const url = window.URL.createObjectURL(blob!);
            const a = document.createElement('a');
            a.href = url;
            a.setAttribute('download', `agendamento-${getDateTime()}.${format}`);
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        }
        if (format == 'csv') {
            (data as []).forEach((el: any, key) => {
                // Converter o objeto para CSV
                el.rowDelimiter = ';';
                jsonexport(el, (err: any, csv: any) => {
                    if (err) {
                        console.error('Erro ao converter JSON para CSV:', err);
                        return;
                    }

                    // Criar um blob com o conteúdo CSV
                    const blob = new Blob([csv], { type: 'text/csv' });

                    // Criar uma URL para o blob
                    const url = window.URL.createObjectURL(blob);

                    // Criar um link de download
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `agendamento-${++key}-${getDateTime()}.csv`; // Nome do arquivo de download
                    document.body.appendChild(a);

                    // Simular um clique no link para iniciar o download
                    a.click();

                    // Limpar a URL do objeto blob
                    window.URL.revokeObjectURL(url);
                    document.body.removeChild(a);
                })
            });
        }
    }

    const handleCleanEvents = async () => {
        try {
            setIsLoading([isLoading[0], isLoading[1], isLoading[2], true])
            const maxDate = dateRef.current!.value
            if (!maxDate) {
                setToast(danger('Selecione uma data.'))
                return
            }
            const res = await api.client.post('/_db_/cleanEvents', { maxDate })
            setToast(success('Eventos limpos com sucesso.'))
        } catch (error) {
            setToast(danger('Erro ao limpar os eventos.'))
            console.log({ error })
        } finally {
            setIsLoading([isLoading[0], isLoading[1], isLoading[2], false])
        }
    }

    return (
        <div>
            <h1>Banco de Dados</h1>
            <div className="flex flex-col m-auto gap-4">

                <div className='rounded-md p-2 bg-orange-50 border border-cyan-100'>
                    <p>Exportar banco de dados</p>
                    <form ref={exportRef} className="flex flex-col p-2 gap-2">
                        <label>
                            <input id="users" type="checkbox" value="users" name="options" />
                            <span>Usuários</span>
                        </label>
                        <label>
                            <input id="studios" type="checkbox" value="studios" name="options" />
                            <span>Estúdios</span>
                        </label>
                        <label>
                            <input id="events" type="checkbox" value="events" name="options" />
                            <span>Eventos</span>
                        </label>
                    </form>
                    <div className="flex flex-row gap-2">
                        {/* <Button
                            intent='primary'
                            onClick={() => exportDb('json')}
                            disabled={isLoading[2]}
                            className="ml-auto"
                        >
                            {isLoading[2]
                                ? <Loading size={24} className='mx-auto' />
                                : 'JSON'
                            }
                        </Button> */}
                        <Button
                            intent='primary'
                            onClick={() => exportDb('csv')}
                            disabled={isLoading[2]}
                        >
                            {isLoading[2]
                                ? <Loading size={24} className='mx-auto' />
                                : 'Download CSV'
                            }
                        </Button>
                    </div>
                </div>

                <div className='rounded-md p-2 bg-orange-50 border border-cyan-100'>
                    <p>Limpar banco de dados</p>
                    <p className="text-red-500"><small>*CUIDADO: Esta ação irá apagar todos os eventos anteriores à data selecionada.</small></p>
                    <p><small>Selecione uma data:</small></p>
                    <div className="flex flex-row gap-2">
                        <input type="date" name="date" id="date" ref={dateRef} />
                        <Button
                            intent='primary'
                            onClick={handleCleanEvents}
                            disabled={isLoading[3]}
                        >
                            {isLoading[3]
                                ? <Loading size={24} className='mx-auto' />
                                : 'Limpar Banco'
                            }
                        </Button>
                    </div>
                </div>

                {/* 

               <div className='flex flex-col rounded-md p-2 bg-orange-50 mb-2 gap-2 border border-cyan-100'>
                    <p>Inserir dados no banco de dados (arquivo .csv)</p>
                    <input type="file" name="file" ref={ inputRef } accept=".csv" />

                    <Button
                        intent='primary'
                        onClick={ insertDb }
                        className='ml-auto'
                        disabled={ isLoading[ 2 ] }
                    >
                        { isLoading[ 2 ]
                            ? <Loading size={ 24 } className='mx-auto' />
                            : 'Inserir'
                        }
                    </Button>
                </div>

                <div className='flex flex-col rounded-md p-2 bg-orange-50 mb-2 gap-2 border border-cyan-100'>
                    <p>Estrutura do banco de dados</p>
                    <Button
                        intent='warning'
                        onClick={ updateDb }
                        className='btn'
                        disabled={ isLoading[ 0 ] }
                    >
                        { isLoading[ 0 ]
                            ? <Loading size={ 24 } className='mx-auto' />
                            : 'Atualizar estrutura'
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
                    
                    */}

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
