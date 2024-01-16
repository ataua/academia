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
    lastName: string;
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
    instructorEvents?: IFullEvent[];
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
    start: Date;
    end: Date;
    availableSpots: number;
    isAuthorized: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

interface IFullEvent extends IEvent {
    id: number;
    price: number;
    title?: string;
    eventAttendees?: IAttendee[];
    allDay?: false;
}

export interface IAttendee {
    userId: string;
    eventId: number;
    isPresent: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}
