import { createRoom, deleteRoom, getRoomById, getRooms, updateRoom } from "@/repositories/RoomRepository"
import { IRoom } from "@/types/models"

export const createRoomService = async (roomData: IRoom) => {
    try {
        return await createRoom(roomData)
    } catch (error) {
        throw error
    }
}

export const getRoomsService = async () => {
    try {
        return await getRooms()
    } catch (error) {
        throw error
    }
}

export const getRoomByIdService = async (id: number) => {
    try {
        return await getRoomById(id)
    } catch (error) {
        throw error
    }
}

export const updateRoomService = async (id: number, roomData: IRoom) => {
    try {
        return await updateRoom(id, roomData)
    } catch (error) {
        throw error
    }
}

export const deleteRoomService = async (id: number): Promise<number> => {
    try {
        return await deleteRoom(id)
    } catch (error) {
        throw error
    }
}
