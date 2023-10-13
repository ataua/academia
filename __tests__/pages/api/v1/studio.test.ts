import { env } from "process"

const headers = { contentType: 'application/json' }

describe( 'Teste rota /studio', () => {
    test( 'Deve criar um novo estúdio', async () => {
        const result = await fetch( `${ env.API_URL }/studio`, {
            headers,
            body: JSON.stringify( { name: 'studio 1' } )
        } )
        expect( result.status ).toBe( 201 )
        expect( result.data.studio.name ).toBe( 'studio 1' )
    } )
} )

// criar studio
// recuperar todos os studios
// recuperar um studio pelo id
// alterar um studio
// deletar um studio
