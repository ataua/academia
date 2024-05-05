import { Model } from "sequelize";
import { UserModel } from "@/(models)/UserModel";
import { IFullEvent, IFullUser, IUser } from '@/(types)/models';
import { ImageModel } from "@/(models)/ImageModel";
import Err from "@/(lib)/err";
import { EventModel } from "@/(models)/EventModel";
import { AttendeeModel } from "@/(models)/AttendeeModel";
import { RoomModel } from "@/(models)/RoomModel";
import { StudioModel } from "@/(models)/StudioModel";
import { Op } from "sequelize";

export const createUser = async ( userData: IUser ): Promise<Model<IUser>> => {
    try {
        const user = await UserModel.create( userData, {
            returning: true,
            attributes: { exclude: [ 'password' ] },
        } );
        return user
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( error?.code || 500, error?.message )
    }
}

export const updateUser = async ( userData: IUser, id: string ): Promise<IUser | null> => {
    try {
        const user = await UserModel.findByPk( id, {
            attributes: { exclude: [ 'password' ] },
        } )
        if ( user ) {
            await user.update( userData )
            await user.save()
            const res = user.get( {
                plain: true,
            } )
            return res
        }
        return null
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( error?.code || 500, error?.message )
    }
}

export const getUserWithPassword = async ( id: string ): Promise<Model<IUser> | null> => {
    try {
        return await UserModel.findByPk( id );
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( error?.code || 500, error?.message )
    }
}

export const getUserById = async ( id: string ): Promise<Model<IUser> | null> => {
    try {
        const user = await UserModel.findByPk(
            id,
            {
                attributes: {
                    exclude: [ 'password' ],
                },
            }
        );
        return user;
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( error?.code || 500, error?.message )
    }
}

export const getUserImage = async ( id: string ) => {
    try {
        const user = await UserModel.findByPk(
            id, { include: [ { model: ImageModel, as: 'image' } ], }
        );
        if ( !user ) throw new Err( 404, 'Não encontrado' )
        const image = user.get( 'image' );
        if ( !image ) throw new Err( 404, 'Não encontrado' )
        return image
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( error?.code || 500, error?.message )
    }
}

export const getUsers = async (): Promise<Model<IUser>[] | null> => {
    try {
        const users = await UserModel.findAll( {
            attributes: {
                exclude: [ 'password' ],
            },
            order: [ [ 'name', 'ASC' ] ],
        } );
        return users;
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( error?.code || 500, error?.message )
    }
}

export const getUserByEmail = async ( email: string ) => {
    try {
        const user = await UserModel.findOne( {
            where: { email },
        } );
        return user as unknown as IUser;
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( error?.code || 500, error?.message )
    }
}

export const deleteUser = async ( id: string ): Promise<number> => {
    try {
        return await UserModel.destroy( { where: { id }, truncate: false } );
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( error?.code || 500, error?.message )
    }
}

export const getInstructors = async (): Promise<Model<IUser>[] | null> => {
    try {
        const instructors = await UserModel.findAll( {
            where: {
                role: [ 'instructor1', 'instructor2' ]
            },
            include: [ {
                model: EventModel,
                as: 'instructorEvents',
                order: [ [ 'start', 'ASC' ] ]
            } ],
            attributes: {
                exclude: [ 'password' ],
            },
            order: [ [ 'name', 'ASC' ] ],
        } );
        return instructors;
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( error?.code || 500, error?.message )
    }
}


export const getUserEvents = async ( userId: string, query?: any ) => {
    try {
        delete query.userId
        const user = await UserModel.findByPk( userId, {
            include: [ {
                model: EventModel,
                as: 'enrolledEvents',
                through: { attributes: [] },
                where: {
                    end: { [ Op.gt ]: new Date() },
                    ...query,
                },
                include: [ {
                    model: UserModel,
                    as: 'instructor',
                    attributes: [ 'name', 'lastName' ],
                    order: [ [ 'name', 'ASC' ] ]
                }, {
                    model: RoomModel,
                    attributes: [ 'name' ],
                    as: 'room',
                    include: [ {
                        model: StudioModel,
                        as: 'studio',
                        attributes: [ 'name' ]
                    } ]
                } ],
                attributes: {
                    exclude: [ 'attendees' ]
                },
                order: [ [ 'start', 'ASC' ] ],
            } ]
        } )
        const events = user?.get( 'enrolledEvents' )
        return events as IFullEvent[]
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message )
    }
}

export const deleteUserEvent = async ( userId: string, eventId: number ) => {
    try {
        const deleted = await AttendeeModel.destroy( { where: { userId, eventId } } )
        if ( deleted > 0 ) {
            await EventModel.increment( { availableSpots: 1 }, { where: { id: eventId } } )
        }
        return deleted
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message )
    }
}

export const createUserEvent = async ( userId: string, eventId: number ) => {
    try {
        const event = await EventModel.findByPk( eventId, { plain: true } )
        if ( !event ) throw new Err( 404, 'Não encontrado' )
        if ( ( event as any ).get( 'availableSpots' ) <= 0 ) throw new Err( 400, 'Não há vagas' )
        await event?.decrement( { availableSpots: 1 } )
        const [ _, created ] = await AttendeeModel.findOrCreate(
            { where: { userId, eventId } }
        )
        return created
    } catch ( error: any ) {
        throw new Err( error.code || 500, error?.message )
    }
}

export const updateIsPresent = async ( userId: string, eventId: number ) => {
    try {
        const attendee = await AttendeeModel.findOne( {
            where: { userId, eventId }
        } )
        await AttendeeModel.update( { isPresent: !attendee?.get( 'isPresent' ) }, { where: { userId, eventId } } )
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message )
    }
}
