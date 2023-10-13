import { env } from "process";
import api from "../../../../src/lib/axios";

const headers = { contentType: 'application/json' }

const userData = {
    name: 'Atauã',
    lastName: 'Pinali Doederlein',
    email: 'ataua.doederlein@gmail.com',
    whatsapp: '+5541988652148'
}

describe( "Teste Endpoints user", () => {
    it( "deve retornar 200", async () => {
        const res = await fetch( `${ env.API_URL }/users` )
            .then( d => d.json() );
            
        expect( res.status ).toBe( 200 );
    } );

    test( 'deve criar um usuário', async () => {
        const result = await fetch( `${ env.API_URL }/users`, {
            method: 'POST',
            headers,
            body: JSON.stringify( userData ),
        } )
            .then( d => d.json() )

        expect( result.status ).toBe( 201 )
        expect( result.data.user.name ).toBe( userData.name )
    } )
} );

// criar user
// alterar user
// recuperar users
// recuperar user pelo id
// recuperar user pelo email
// recuperar user por email e password
// deletar user
