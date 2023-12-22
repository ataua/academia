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
                'b1': '#531cb3',
                'b2': '#9e5d2ee',
                'a1': '#eca400',
                'a2': '#f9c64d',
                'c1': '#ffe900',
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

