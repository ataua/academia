import { StudioModel } from "@/(db)/models/StudioModel";
import { IStudio } from '@/(types)/models';
import { RoomModel } from "@/(db)/models/RoomModel";
import { InstructorModel } from "@/(db)/models/InstructorModel";
import Err from "@/lib/err";

export const createStudio = async ( StudioData: IStudio ) => {
    try {
        return await StudioModel.create( StudioData, {
            returning: true,
        } );
    } catch ( error: any ) {
        throw new Err( 500, error.message );
    }
}

export const getStudioById = async ( id: number ) => {
    try {
        const studio = await StudioModel.findByPk(
            id,
            {
                include: {
                    model: RoomModel,
                },
            }
        );
        return studio;
    } catch ( error: any ) {
        throw new Err( 500, error.message );
    }
}

export const getStudios = async () => {
    try {
        const studios = await StudioModel.findAll( {
            include: [ {
                model: RoomModel,
            }, {
                model: InstructorModel,
            } ],
        } );
        return studios;
    } catch ( error: any ) {
        throw new Err( 500, error.message );
    }
}

export const updateStudio = async ( id: number, StudioData: IStudio ) => {
    try {
        const studio = await StudioModel.findByPk( id );
        if ( studio ) {
            await studio.update( StudioData );
            await studio.save()
            const res = studio.get( { plain: true } )
            return res;
        }
        return null;
    } catch ( error: any ) {
        throw new Err( 500, error.message );
    }
}

export const deleteStudio = async ( id: number ) => {
    try {
        return await StudioModel.destroy( { where: { id }, truncate: false } );
    } catch ( error: any ) {
        throw new Err( 500, error.message );
    }
}

