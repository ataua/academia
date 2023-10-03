export interface IUser {
    id?: string;
    name: string;
    lastName?: string;
    email: string;
    whatsapp?: string;
    password?: string;
    isAdmin?: boolean;
    isInstructor?: boolean;
    description?: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IStudio {
    id?: number;
    name: string;
    address: string;
    phone: string;
    email: string;
    website?: string;
    description?: string;
    adminId: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IRoom {
    id?: number;
    name: string;
    studioId: number;
    capacity: number;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IInstructor {
    id?: string;
    studioId: number;
    can_create: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IScheduleModel {
    id?: number
    date: Date;
    start_time: Time;
    end_time: Time;
    roomId: number;
    eventId: number;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IInstructorRoom {
    id?: number;
    instructorId: number;
    roomId: number;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IEvent {
    id?: number;
    name: string;
    type: 'class' | 'meeting';
    description: string;
    instructorId: number;
    price?: number;
    roomId: number;
    available_spots: number;
    is_authorized: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IAttendee {
    id?: number;
    userId: string;
    eventId: number;
    createdAt?: Date;
    updatedAt?: Date;
}
