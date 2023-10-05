import { Association, Model } from "sequelize";
import { StudioModel } from "../models/StudioModel";
import { IStudio } from '../types/models.d';
import { RoomModel } from "@/models/RoomModel";
import { InstructorModel } from "@/models/InstructorModel";
import Err from "@/lib/err";

export const createStudio = async ( StudioData: IStudio ) => {
    try {
        const studio = await StudioModel.create( StudioData, {
            returning: true,
        } );
        return studio
    } catch ( error: any ) {
        throw new Err( 500, error );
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
        throw new Err( 500, error );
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
        throw new Err( 500, error );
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
        throw new Err( 500, error );
    }
}

export const deleteStudio = async ( id: number ) => {
    try {
        return await StudioModel.destroy( { where: { id }, truncate: false } );
    } catch ( error: any ) {
        throw new Err( 500, error );
    }
}

