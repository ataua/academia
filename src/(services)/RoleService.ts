import { adminToInstructor, anyToUser, changeInstructor, instructorToAdmin, userToAdmin, userToInstructor } from "@/(repositories)/RoleRepository"
import { getUserById, updateUser } from "@/(repositories)/UserRepository"
import { IFullUser, IUser } from "@/(types)/models"
import Err from "@/lib/err"

export const updateRoleService = async ( id: string, role: 'user' | 'instructor1' | 'instructor2' | 'admin' ) => {
    try {
        const user = await getUserById( id ) as unknown as IFullUser
        if ( !user ) throw new Err( 404, 'Não encontrado' )
        if ( user.role === role ) throw new Err( 400, 'Usuário já possui esse perfil' )
        const res = await updateUser( { role } as IUser, id )
        return res?.role === role
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}
