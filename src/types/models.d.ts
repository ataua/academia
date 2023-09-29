export interface IUser {
    id?: string;
    username?: string;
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
    responsible_id?: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IRoom {
    id?: number;
    name: string;
    studio_id: number;
    capacity: number;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IInstructor {
    id: string;
    studio_id: number;
    can_create: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IScheduleModel {
    id: number
    date: Date;
    start_time: Time;
    end_time: Time;
    room_id: number;
    event_id: number;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IEvent {
    id?: number;
    name: string;
    type: 'class' | 'meeting';
    description?: string;
    instructor_id: number;
    price?: number;
    room_id: number;
    available_spots: number;
    is_authorized: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IAttendee {
    id: number;
    user_id: string;
    event_id: number;
    createdAt?: Date;
    updatedAt?: Date;
}
