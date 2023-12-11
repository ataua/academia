import z from "zod";

export const ImageSchema = z.object( {
    id: z.number()
        .optional(),
    name: z.string()
        .optional(),
    // TODO: validate mimetype of the image (webp, jpeg or png)
    data: z.string(),
    createdAt: z.date()
        .optional(),
    updatedAt: z.date()
        .optional(),
} ).refine( ( obj ) => {
    const validMimetypes = [ "image/webp", "image/jpeg", "image/png" ];
    const mimetype = obj.data.split( ";" )[ 0 ];
    return validMimetypes.includes( mimetype );
}, { message: "Invalid image mimetype" } );;

export const UserSchema = z.object( {
    id: z.string()
        .uuid()
        .optional(),
    name: z.string( { required_error: 'Favor fornecer um nome.' } )
        .trim()
        .regex( /^(?!\s)[A-Za-zÀ-ú]{1}[A-Za-zÀ-ú1-9]{1,49}$/, "Utilize apenas letras, sem espaços." )
        .regex( /^(?!\s)[A-Za-zÀ-ú][A-Za-zÀ-ú1-9]{1,50}$/, "Nome deve começar com uma letra." )
        .min( 2, 'Forneça ao menos 2 caracteres' ),
    lastName: z.string()
        .trim()
        .regex( /^[A-Za-z\s]{2,50}$/, "Utilize apenas letras e espaços." )
        .optional(),
    imageId: z.number()
        .optional(),
    image: z.string()
        .optional(),
    email: z.string()
        .trim()
        .email( 'Formato de e-mail inválido' ),
    whatsapp: z.string()
        .regex( /^\(\d{2}\)\s9\d{4}-\d{4}$/, "Formato: (00) 90000-0000" )
        .optional(),
    password: z.string()
        .trim()
        .min( 6, 'Utilize no mínimo 6 caracteres.' )
        .regex( /^.*[A-Z].*$/, "Utilize no mínimo uma letra MAIÚSCULA" )
        .regex( /^.*[a-z].*$/, "Utilize no mínimo uma letra minúscula" )
        .regex( /^.*\d.*$/, "Utilize no mínimo um número" )
        .regex( /^.*[#\-\(\)@$!%*?&].*$/, "Utilize no mínimo um caractere especial: # ( - @ $ ! % * ? & + / )" )
        .regex( /^\S*$/, 'Não utilize espaços' )
        .optional(),
    role: z.union( [ z.literal( "user" ), z.literal( "admin" ), z.literal( "instructor1" ), z.literal( "instructor2" ) ] )
        .default( 'user' ),
    description: z.string()
        .optional(),
    createdAt: z.date()
        .optional(),
    updatedAt: z.date()
        .optional(),
} );

export const UpdateUserSchema = z.object( {
    name: z.string( { required_error: 'Favor fornecer um nome.' } )
        .trim()
        .regex( /^(?!\s)[A-Za-zÀ-ú]{1}[A-Za-zÀ-ú1-9]{1,49}$/, "Utilize apenas letras, sem espaços." )
        .regex( /^(?!\s)[A-Za-zÀ-ú][A-Za-zÀ-ú1-9]{1,50}$/, "Nome deve começar com uma letra." )
        .min( 2, 'Forneça ao menos 2 caracteres' ),
    lastName: z.string( { required_error: 'Favor fornecer um sobrenome.' } )
        .trim()
        .regex( /^[A-Za-z\s]{2,50}$/, "Utilize apenas letras e espaços." )
        .optional(),
    email: z.string( { required_error: 'Favor fornecer um e-mail.' } )
        .trim()
        .email( 'Formato de e-mail inválido' ),
    whatsapp: z.string( { required_error: 'Favor fornecer um número de celular.' } )
        .regex( /^\(\d{2}\)\s9\d{4}-\d{4}$/, "Formato: (00) 90000-0000" )
        .optional(),
    password: z.string()
        .trim()
        .min( 6, 'Utilize no mínimo 6 caracteres.' )
        .regex( /^.*[A-Z].*$/, "Utilize no mínimo uma letra MAIÚSCULA" )
        .regex( /^.*[a-z].*$/, "Utilize no mínimo uma letra minúscula" )
        .regex( /^.*\d.*$/, "Utilize no mínimo um número" )
        .regex( /^.*[#\-\(\)@$!%*?&].*$/, "Utilize no mínimo um caractere especial: # ( - @ $ ! % * ? & + / )" )
        .regex( /^\S*$/, 'Não utilize espaços' )
        .optional(),
    password_confirmation: z.string()
        .optional(),
    description: z.string()
        .optional(),
} ).superRefine( ( { password, password_confirmation }, ctx ) => {
    if ( password && password !== password_confirmation ) {
        ctx.addIssue( { code: 'custom', path: [ 'password_confirmation' ], message: 'Confirmação de senha não é válida.' } );
        return z.NEVER;
    }
} );

export const NewUserSchema = z.object( {
    name: z.string( { required_error: 'Favor fornecer um nome.' } )
        .trim()
        .regex( /^(?!\s)[A-Za-zÀ-ú]{1}[A-Za-zÀ-ú1-9]{1,49}$/, "Utilize apenas letras, sem espaços." )
        .regex( /^(?!\s)[A-Za-zÀ-ú][A-Za-zÀ-ú1-9]{1,50}$/, "Nome deve começar com uma letra." )
        .min( 2, 'Forneça ao menos 2 caracteres' ),
    lastName: z.string( { required_error: 'Favor fornecer um sobrenome.' } )
        .trim()
        .regex( /^[A-Za-z\s]{2,50}$/, "Utilize apenas letras e espaços." ),
    email: z.string( { required_error: 'Favor fornecer um e-mail válido.' } )
        .trim()
        .email( 'Formato de e-mail inválido' ),
    whatsapp: z.string( { required_error: 'Favor fornecer um número de celular.' } )
        .regex( /^\(\d{2}\)\s[89]\d{4}-\d{4}$/, "Formato: (00) 90000-0000" ),
    password: z.string( { required_error: 'Favor fornecer uma senha.' } )
        .trim()
        .min( 6, 'Utilize no mínimo 6 caracteres.' )
        .regex( /^.*[A-Z].*$/, "Utilize no mínimo uma letra MAIÚSCULA" )
        .regex( /^.*[a-z].*$/, "Utilize no mínimo uma letra minúscula" )
        .regex( /^.*\d.*$/, "Utilize no mínimo um número" )
        .regex( /^.*[#\-\(\)@$!%*?&].*$/, "Utilize no mínimo um caractere especial: # ( - @ $ ! % * ? & + / )" )
        .regex( /^\S*$/, 'Não utilize espaços' )
        .optional(),
    password_confirmation: z.string( { required_error: 'Favor fornecer uma senha.' } ),
    description: z.string()
        .optional(),
} ).superRefine( ( { password, password_confirmation }, ctx ) => {
    if ( password !== password_confirmation ) {
        ctx.addIssue( { code: 'custom', path: [ 'password_confirmation' ], message: 'Confirmação de senha não é válida.' } );
        return z.NEVER;
    }
} )

export const LoginSchema = z.object( {
    email: z.string()
        .trim()
        .email( 'Formato de e-mail inválido' ),
    password: z.string()
        .trim()
        .min( 6, 'Utilize no mínimo 6 caracteres.' )
        .regex( /^.*[A-Z].*$/, "Utilize no mínimo uma letra MAIÚSCULA" )
        .regex( /^.*[a-z].*$/, "Utilize no mínimo uma letra minúscula" )
        .regex( /^.*\d.*$/, "Utilize no mínimo um número" )
        .regex( /^.*[#\-\(\)@$!%*?&].*$/, "Utilize no mínimo um caractere especial: # ( - @ $ ! % * ? & + / )" )
        .regex( /^\S*$/, 'Não utilize espaços' )
        .optional(),
} );

export const StudioSchema = z.object( {
    id: z.number()
        .optional(),
    name: z.string( { required_error: 'Favor fornecer um nome.' } )
        .trim()
        .regex( /^[A-Za-z\s]{2,50}$/, "Utilize apenas letras e espaços." )
        .optional(),
    imageId: z.string()
        .optional(),
    address: z.string(),
    phone: z.string()
        .regex( /^\(\d{2}\)9\d{4}-\d{4}$/, "Formato: (00)90000-0000" )
        .optional(),
    email: z.string()
        .trim()
        .email( 'Formato de e-mail inválido.' ),
    website: z.string()
        .trim()
        .regex( /^(?!\s)+(https?:\/\/)?[a-z]+(\.[a-z]+)+$/, "Informe uma URL válida." )
        .optional(),
    description: z.string()
        .optional(),
    adminId: z.string()
        .uuid()
        .optional(),
    createdAt: z.date()
        .optional(),
    updatedAt: z.date()
        .optional(),
} );

export const NewStudioSchema = z.object( {
    name: z.string( { required_error: 'Favor fornecer um nome.' } )
        .trim(),
    address: z.string( { required_error: 'Favor fornecer um endereço.' } )
        .trim(),
    phone: z.string( { required_error: 'Favor fornecer um telefone.' } )
        .regex( /^\(\d{2}\)\s\d{4,5}-\d{3,4}_*$/, "Formato: (00) 00000-0000" ),
    email: z.string( { required_error: 'Favor fornecer um e-mail.' } )
        .trim()
        .email( 'Formato de e-mail inválido.' ),
    website: z.string()
        .trim()
        .regex( /^(?!\s)+(https?:\/\/)?[a-z]+(\.[a-z]+)+$/, "Informe uma URL válida." )
        .optional(),
    description: z.string()
        .optional(),
    adminId: z.string( { required_error: 'Selecione um responsável.' } )
} );

export const RoomSchema = z.object( {
    id: z.number()
        .optional(),
    name: z.string( { required_error: 'Favor fornecer um nome.' } )
        .trim(),
    imageId: z.number()
        .optional(),
    studioId: z.number(),
    capacity: z.number(),
    createdAt: z.date()
        .optional(),
    updatedAt: z.date()
        .optional(),
} );

export const InstructorSchema = z.object( {
    id: z.string()
        .uuid()
        .optional(),
    studioId: z.number()
        .optional(),
    createdAt: z.date()
        .optional(),
    updatedAt: z.date()
        .optional(),
} );

export const InstructorRoomSchema = z.object( {
    instructorId: z.string()
        .uuid()
        .optional(),
    roomId: z.number(),
    createdAt: z.date()
        .optional(),
    updatedAt: z.date()
        .optional(),
} );

export const EventSchema = z.object( {
    id: z.number()
        .optional(),
    name: z.string( { required_error: 'Favor fornecer um nome.' } )
        .trim(),
    type: z.union( [ z.literal( "class" ), z.literal( "meeting" ) ] ),
    description: z.string()
        .optional(),
    price: z.number()
        .default( 0 )
        .optional(),
    priceType: z.union( [ z.literal( "monthly" ), z.literal( "once" ) ] ),
    imageId: z.number()
        .optional(),
    instructorId: z.string()
        .uuid()
        .optional(),
    roomId: z.number(),
    availableSpots: z.number( { required_error: 'Informe o número de vagas.' } ),
    repeat: z.number(),
    isAuthorized: z.boolean(),
    createdAt: z.date()
        .optional(),
    updatedAt: z.date()
        .optional(),
} );

export const ScheduleSchema = z.object( {
    id: z.number()
        .optional(),
    date: z.date(),
    startTime: z.number(),
    endTime: z.number(),
    roomId: z.number(),
    eventId: z.number(),
    createdAt: z.date()
        .optional(),
    updatedAt: z.date()
        .optional(),
} );

export const AttendeeSchema = z.object( {
    userId: z.string()
        .uuid(),
    eventId: z.number(),
    createdAt: z.date()
        .optional(),
    updatedAt: z.date()
        .optional(),
} );
