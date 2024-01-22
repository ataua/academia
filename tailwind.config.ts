import { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/(components)/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        fontFamily: {
            mooli: [ 'Mooli', 'sans-serif' ],
            exo2: [ 'Exo 2', 'sans-serif' ],
        },
        extend: {
            colors: {
                'b1': '#531cb3', // azul
                'b2': '#2E86AB', // azul turquesa
                'a1': '#edb200', // dourado ffd700 eca400
                'a2': '#ffb746', // bege
                'c1': '#a30b37', // bordô
                'c2': '#ffb6c1', // rosa
            },
        }
    },
    plugins: [
        require( '@tailwindcss/forms' )( {
            // strategy: 'base'
        } ),
    ],
}

export default config

