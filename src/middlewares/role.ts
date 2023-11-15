import { NextApiRequest, NextApiResponse } from "next";

export const userIsAdmin = ( req: NextApiRequest, res: NextApiResponse, next: ( req: NextApiRequest, res: NextApiResponse ) => {} ) => {
    if ( req.user.role === 'admin' ) {
        return next( req, res );
    }
    // User is not authorized
    return res.status( 403 ).json( { error: 'Acesso Negado.' } );
};

export const userIsInstructor = ( req: NextApiRequest, res: NextApiResponse, next: ( req: NextApiRequest, res: NextApiResponse ) => {} ) => {
    if ( req.user.role === 'instructor' || req.user.role === 'admin' ) {
        return next( req, res );
    }
    // User is not authorized
    return res.status( 403 ).json( { error: 'Acesso Negado.' } );
};
