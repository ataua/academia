import api from "../../../../src/lib/axios"

const headers = { headers: { contentType: 'application/json' } }

describe( 'Teste rota /studio', () => {
    test( 'Deve criar um novo estúdio', async () => {
        const result = await api.post( '/', {
            name: 'studio 1'
        }, headers )
        expect( result.status ).toBe( 201 )
        expect( result.data.studio.name ).toBe( 'studio 1' )
    } )
} )

// criar studio
// recuperar todos os studios
// recuperar um studio pelo id
// alterar um studio
// deletar um studio
