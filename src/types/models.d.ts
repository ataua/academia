
export interface IImage {
    id?: number;
    alt: string;
    src: string;
    roomId?: number;
    userId?: string;
    studioId?: string;
    eventId?: string;
}
export interface IUser {
    id?: string;
    name: string;
    imageId?: number;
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
    imageId?: string;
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
    imageId?: number;
    studioId: number;
    capacity: number;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IInstructor {
    id?: string;
    studioId: number;
    canCreate: boolean;
    createdAt?: Date;
    updatedAt?: Date;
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

export interface IAttendee {
    userId: string;
    eventId: number;
    createdAt?: Date;
    updatedAt?: Date;
}
