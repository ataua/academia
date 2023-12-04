export interface IImage {
    id?: number;
    name?: string;
    data: Buffer;
}

export interface IFullImage extends IImage {
    id: number;
}

type IRole = 'user' | 'admin' | 'instructor1' | 'instructor2' | 'gest';

export interface IUser {
    id?: string;
    name: string;
    imageId?: number;
    lastName?: string;
    email: string;
    whatsapp?: string;
    password?: string;
    role?: IRole;
    description?: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IFullUser extends IUser {
    id: string;
    role: IRole;
}

export interface IStudio {
    id?: number;
    name: string;
    imageId?: number;
    address: string;
    phone: string;
    email: string;
    website?: string;
    description?: string;
    adminId: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IFullStudio extends IStudio {
    id: number;
    rooms?: IFullRoom[];
}

export interface IRoom {
    id?: number;
    name: string;
    imageId?: number;
    studioId: number;
    capacity: number;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IFullRoom extends IRoom {
    id: number;
}

export interface IInstructor {
    id?: string;
    studioId?: number;
    deletedAt?: Date;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IFullInstructor {
    id: string;
    studioId: number;
}

export interface IInstructorRoom {
    instructorId: string;
    roomId: number;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IEvent {
    id?: number;
    name: string;
    type: 'class' | 'meeting';
    description?: string;
    price?: number;
    priceType: 'monthly' | 'once';
    repeat: number;
    imageId?: number;
    instructorId: string;
    roomId: number;
    availableSpots: number;
    isAuthorized: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

interface IFullEvent extends IEvent {
    id: number;
    price: number;
}

export interface ISchedule {
    id?: number
    date: Date;
    startTime: number; // time
    endTime: number; // time
    roomId: number;
    eventId: number;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IFullSchedule extends ISchedule {
    id: number;
}

export interface IAttendee {
    userId: string;
    eventId: number;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IFullAttendee extends IAttendee {
    id: number;
}
