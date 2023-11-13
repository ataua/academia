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
    }
}

module.exports = nextConfig
