import dotenv from "dotenv";
import api from "../../../../src/lib/axios";

dotenv.config( { path: "../../.env.ci" } );

describe( "Teste Endpoints user", () => {
    it( "deve retornar 200", async () => {

        const res = await api.get( `/users` );
        console.log( res );
        expect( res.status ).toBe( 200 );
    } );
} );

// criar user
// alterar user
// recuperar users
// recuperar user pelo id
// recuperar user pelo email
// recuperar user por email e password
// deletar user
