import { adminToInstructor, anyToUser, changeInstructor, instructorToAdmin, userToAdmin, userToInstructor } from "@/(repositories)/RoleRepository"
import { getUserById, updateUser } from "@/(repositories)/UserRepository"
import { IFullUser, IUser } from "@/(types)/models"
import Err from "@/lib/err"

export const updateRoleService = async ( id: string, role: 'user' | 'instructor1' | 'instructor2' | 'admin' ) => {
    try {
        const user = await getUserById( id ) as unknown as IFullUser
        if ( !user ) throw new Err( 404, 'User not found' )
        if ( user.role === role ) throw new Err( 400, 'User already has this role' )
        const res= await updateUser( { role } as IUser, id )
        return res?.role === role
        
        // switch ( role ) {
        //     case 'user':
        //         await anyToUser( id )
        //         break
        //     case 'admin':
        //         if ( user?.role === 'user' ) await userToAdmin( id )
        //         if ( user?.role.startsWith( 'instructor' ) ) await instructorToAdmin( id )
        //         break
        //     case 'instructor1':
        //         if ( user?.role === 'user' ) await userToInstructor( id, role )
        //         if ( user?.role === 'instructor2' ) await changeInstructor( id, role )
        //         if ( user?.role === 'admin' ) await adminToInstructor( id )
        //         break
        //     case 'instructor2':
        //         if ( user?.role === 'user' ) await userToInstructor( id, role )
        //         if ( user?.role === 'instructor1' ) await changeInstructor( id, role )
        //         if ( user?.role === 'admin' ) await adminToInstructor( id )
        //         break
        //     default:
        //         throw new Err( 400, 'Invalid role' )
        // }
    } catch ( error: any ) {
        throw new Err( error.code ?? 500, error.message ?? error )
    }
}
