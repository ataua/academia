
export interface IUserModel {
    id: string;
    username: string;
    name: string;
    lastName: string;
    email: string;
    whatsapp: string;
    password: string;
    isAdmin: boolean;
    isInstructor: boolean;
    description: string;
}

export interface IUserAttributes extends Omit<IUserModel, ["id", "createdAt", "updatedAt"]> {}

export interface IUserAttributesOptional extends Partial<IUserModel> {}
