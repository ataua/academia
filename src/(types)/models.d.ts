export interface IImage {
    id?: number;
    name?: string;
    data: Buffer;
}

export interface IFullImage extends IImage {
    id: number;
}

type IRole = 'user' | 'instructor1' | 'instructor2';

export interface IUser {
    id?: string;
    name: string;
    imageId?: number;
    lastName: string;
    email: string;
    whatsapp?: string;
    password?: string;
    role?: IRole;
    isAdmin?: boolean;
    isActive?: boolean;
    description?: string;
    instructorEvents?: IFullEvent[];
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IFullUser extends IUser {
    id: string;
    role: IRole;
    isAdmin: boolean;
    isActive: boolean;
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
    adminId?: string;
    rooms?: IFullRoom[];
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IFullStudio extends IStudio {
    id: number;
}

export interface IRoom {
    id?: number;
    name: string;
    imageId?: number;
    studioId?: number;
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
    instructorId?: string;
    roomId?: number;
    start: Date;
    end: Date;
    availableSpots: number;
    isAuthorized: boolean;
    title?: string;
    eventAttendees?: IAttendee[];
    allDay?: false;
    createdAt?: Date;
    updatedAt?: Date;
}

interface IFullEvent extends IEvent {
    id: number;
    price: number;
    instructor?: {
        id: string;
        name: string;
        lastName: string;
    }
    room?: {
        id: string;
        name: string;
        studio?: {
            id: string;
            name: string;
        }
    }
}

export interface IAttendee {
    userId: string;
    eventId: number;
    isPresent: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}
