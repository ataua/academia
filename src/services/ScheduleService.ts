import Err from "@/lib/err"
import {
    createSchedule,
    deleteSchedule,
    getScheduleByAttendee,
    getScheduleById,
    getScheduleByInstructor,
    getSchedules,
    updateSchedule
} from "@/repositories/ScheduleRepository"
import { ISchedule } from "@/types/models"

export const createScheduleService = async ( scheduleData: ISchedule ) => {
    try {
        return await createSchedule( scheduleData )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error )
    }
}

export const getSchedulesService = async () => {
    try {
        return await getSchedules()
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error )
    }
}

export const getScheduleByIdService = async ( scheduleId: string ) => {
    try {
        const schedule = await getScheduleById( parseInt( scheduleId ) )
        if ( !schedule ) throw new Err( 404, "Schedule not found" )
        return schedule
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error )
    }
}

export const getSchedulesByInstructorService = async ( instructorId: string ) => {
    try {
        return await getScheduleByInstructor( instructorId )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error )
    }
}

export const getSchedulesByAttendeeService = async ( attendeeId: string ) => {
    try {
        return await getScheduleByAttendee( attendeeId )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error )
    }
}

export const updateScheduleService = async ( scheduleId: string, scheduleData: ISchedule ) => {
    try {
        const schedule = await updateSchedule( parseInt( scheduleId ), scheduleData )
        if ( !schedule ) throw new Err( 500, 'Schedule could not be updated' )
        return schedule
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error )
    }
}

export const deleteScheduleService = async ( scheduleId: string ) => {
    try {
        return await deleteSchedule( parseInt( scheduleId ) )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error )
    }
}
