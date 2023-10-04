import { Association, Model } from "sequelize";
import { StudioModel } from "../models/StudioModel";
import { IStudio } from '../types/models.d';
import { RoomModel } from "@/models/RoomModel";
import { InstructorModel } from "@/models/InstructorModel";

export const createStudio = async ( StudioData: IStudio ): Promise<Model<IStudio>> => {
    try {
        const studio = await StudioModel.create( StudioData, {
            returning: true,
        } );
        return studio
    } catch ( error ) {
        throw error;
    }
}


export const getStudioById = async ( id: number ): Promise<Model<IStudio> | null> => {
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
    } catch ( error ) {
        throw error;
    }
}

export const getStudios = async (): Promise<Model<IStudio>[]> => {
    try {
        const studios = await StudioModel.findAll( {
            include: [ {
                model: RoomModel,
            }, {
                model: InstructorModel,
            } ],
        } );
        return studios;
    } catch ( error ) {
        throw error;
    }
}

export const updateStudio = async ( id: number, StudioData: IStudio ): Promise<IStudio | null> => {
    try {
        const studio = await StudioModel.findByPk( id );
        if ( studio ) {
            await studio.update( StudioData );
            await studio.save()
            const res = studio.get( { plain: true } )
            return res;
        }
        return null;
    } catch ( error ) {
        throw error;
    }
}

export const deleteStudio = async ( id: number ): Promise<number> => {
    try {
        return await StudioModel.destroy( { where: { id }, truncate: false } );
    } catch ( error ) {
        throw error;
    }
}

