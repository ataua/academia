import { Model } from "sequelize";
import { RoomModel } from "@/(models)/RoomModel";
import { IRoom } from '@/(types)/models';
import Err from "@/(lib)/err";

export const createRoom = async ( RoomData: IRoom ): Promise<Model<IRoom>> => {
    try {
        const room = await RoomModel.create( RoomData, {
            returning: true,
        } );
        return room
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message );
    }
}

export const getRoomById = async ( id: number ): Promise<Model<IRoom> | null> => {
    try {
        const room = await RoomModel.findByPk( id );
        return room;
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message );
    }
}

export const getRooms = async (): Promise<Model<IRoom>[]> => {
    try {
        const rooms = await RoomModel.findAll();
        return rooms;
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message );
    }
}

export const updateRoom = async ( id: number, RoomData: IRoom ): Promise<IRoom | null> => {
    try {
        const room = await RoomModel.findByPk( id );
        if ( room ) {
            await room.update( RoomData );
            await room.save()
            const res = room.get( { plain: true } )
            return res as IRoom;
        }
        return null;
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message );
    }
}

export const deleteRoom = async ( id: number ): Promise<number> => {
    try {
        return await RoomModel.destroy( { where: { id }, truncate: false } );
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message );
    }
}

