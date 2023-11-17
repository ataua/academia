/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'lh3.googleusercontent.com',
            }, {
                protocol: 'http',
                hostname: 'localhost:3000',
            }, {
                protocol: 'http',
                hostname: 'localhost',
            }, {
                protocol: 'http',
                hostname: 'casadedelo.com.br',
            }, {
                protocol: 'http',
                hostname: 'agendamento.casadedelo.com.br',
            }, {
                protocol: 'https',
                hostname: 'casadedelo.com.br',
            }, {
                protocol: 'https',
                hostname: 'agendamento.casadedelo.com.br',
            }, {
                protocol: 'https',
                hostname: 'agendamento-delta.vercel.app',
            },
        ],
    },
    headers: async () => {
        return [ {
            source: '/api/:path*',
            headers: (req) => {
                const origin = req.headers.origin
                const allowedOrigins = [
                    'https://agendamento.casadeelo.com.br',
                    'https://agendamento.*.vercel.app',
                ];
                if (allowedOrigins.some((allowedOrigin) =>
                    new RegExp(allowedOrigin).test(origin)
                )) {
                    return [
                        { key: 'Access-Control-Allow-Origin', value: [ origin ] },
                        { key: 'Access-Control-Allow-Methods', value: 'GET,PUT,POST,DELETE,PATCH,OPTIONS' },
                        { key: 'Access-Control-Allow-Headers', value: 'Content-Type, Authorization' },
                    ]
                }
                return []
            },
        } ]
    },
}

module.exports = nextConfig
