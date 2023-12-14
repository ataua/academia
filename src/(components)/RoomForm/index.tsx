import { useToaster } from "@/(context)/toasterctx"
import api from "@/(lib)/axios"
import { IFullRoom } from "@/(types)/models"
import { Button } from "@blueprintjs/core"
import { useState } from "react"

const RoomForm = ( { room, action }: { room: IFullRoom, action: 'create' | 'update' } ) => {
    const { setToast } = useToaster()
    const [ isEditing, setIsEditing ] = useState( false )

    const handleSubmit = ( e: React.FormEvent ) => {
        e.preventDefault()
        let success = false
        const formData = new FormData( e.target as HTMLFormElement )
        formData.append( 'studioId', JSON.stringify( room.studioId ) )
        room?.id && formData.append( 'id', JSON.stringify( room.id ) )
        const roomData = Object.fromEntries( formData )
        console.log( roomData )
        const fetcher = action === 'create'
            ? api.client.post( '/rooms', roomData )
            : api.client.patch( `/rooms/${ room.id }`, roomData )
        fetcher.then( ( { data } ) => {
            delete data.updatedAt
            delete room.updatedAt
            if ( action === 'create' && data.id ) {
                setToast( {
                    message: 'Sala criada com sucesso',
                    intent: 'success',
                    icon: 'tick',
                    key: Date.now()
                } )
                success = true
            } else if ( action === 'update' && JSON.stringify( data ) !== JSON.stringify( room ) ) {
                setToast( {
                    message: 'Sala atualizada com sucesso',
                    intent: 'success',
                    icon: 'tick',
                    key: Date.now()
                } )
                success = true
            } else {
                setToast( {
                    message: 'Erro ao criar / atualizar sala',
                    intent: 'danger',
                    icon: 'cross',
                    key: Date.now()
                } )
            }
        } )
            .catch( ( error ) => {
                console.log( error )
                setToast( {
                    message: 'Erro ao criar / atualizar sala',
                    intent: 'danger',
                    icon: 'cross',
                    key: Date.now()
                } )
            } )
            .finally( () => {
                setIsEditing( false )
                if ( success ) {
                    window?.location.reload()
                }
            } )
    }

    return (
        isEditing
            ? <div>
                <form
                    onSubmit={ handleSubmit }
                    className='flex flex-col px-4 gap-2'
                >
                    <div className="flex flex-col gap-2">
                        <input
                            type="text"
                            name="name"
                            className='w-full p-0'
                            placeholder="Sala 1"
                            defaultValue={ room.name }
                        />
                        <div className="flex gap-2">
                            <label
                                className="flex gap-2 w-full"
                            >
                                <input
                                    type="number"
                                    name="capacity"
                                    className='w-[60px] p-0'
                                    defaultValue={ room.capacity }
                                />
                                <span className=''>lugares</span>
                            </label>
                            <Button
                                type='reset'
                                icon='cross'
                                intent="danger"
                                className='rounded-md'
                                onClick={ () => setIsEditing( false ) }
                            />
                            <Button
                                type='submit'
                                icon='tick'
                                intent="primary"
                                className='rounded-md'
                            />
                        </div>

                    </div>
                </form>
            </div>
            : action === 'update'
                ? <Button
                    onClick={ () => setIsEditing( true ) }
                    intent="success"
                    className='rounded-md flex flex-col gap-2'
                >
                    <p>{ room.name }</p>
                    <p>{ room.capacity } lugares</p>
                </Button>
                : <Button
                    intent='primary'
                    icon='add'
                    className='w-10 h-10 grid place-content-center rounded-full'
                    onClick={ () => setIsEditing( true ) }
                />

    )
}
export default RoomForm
