import Err from "@/lib/err"
import { ScheduleModel } from "@/models/ScheduleModel"
import { ISchedule } from "@/types/models"

export const createSchedule = async ( scheduleData: ISchedule ) => {
    try {
        return await ScheduleModel.create( scheduleData, {
            returning: true
        } )
    }
    catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error )
    }
}

export const getSchedules = async () => {
    try {
        return ScheduleModel.findAll()
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error )
    }
}

export const getScheduleById = async ( scheduleId: number ) => {
    try {
        return await ScheduleModel.findByPk( scheduleId )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error )
    }
}

export const getScheduleByInstructor = async ( instructorId: string ) => {
    try {
        return await ScheduleModel.findAll( { where: { instructorId } } )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error )
    }
}

export const getScheduleByAttendee = async ( attendeeId: string ) => {
    try {
        return await ScheduleModel.findAll( { where: { attendeeId } } )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error )
    }
}

export const updateSchedule = async ( scheduleId: number, scheduleData: ISchedule ) => {
    try {
        const schedule = await ScheduleModel.findByPk( scheduleId )
        if ( !schedule ) throw new Err( 404, 'Schedule not found' )
        await schedule.update( scheduleData )
        return await ( schedule.get( { plain: true } ) )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error )
    }
}

export const deleteSchedule = async ( scheduleId: number ) => {
    try {
        return await ScheduleModel.destroy( { where: { id: scheduleId }, truncate: false } )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error )
    }
}
