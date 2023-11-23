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
                protocol: 'https',
                hostname: 'casadedelo.com.br',
            }, {
                protocol: 'http',
                hostname: 'agendamento.casadedelo.com.br',
            }, {
                protocol: 'https',
                hostname: 'agendamento.casadedelo.com.br',
            }, {
                protocol: 'https',
                hostname: 'agendamento-delta.vercel.app',
            }, {
                protocol: 'https',
                hostname: 'casadeelo.vercel.app',
            }
        ],
    },
    async headers () {
        return [
            {
                source: '/:path*',
                headers: [
                    {
                        key: 'X-Content-Type-Options',
                        value: 'nosniff'
                    },
                    {
                        key: 'X-Frame-Options',
                        value: 'SAMEORIGIN'
                    },
                    {
                        key: 'Access-Control-Allow-Origin',
                        value: '*'
                    },
                    {
                        key: 'Content-Security-Policy',
                        value: `default-src 'self' ${ process.env.NEXTAUTH_URL } 'data:image' http://www.w3.org https://*.googleusercontent.com https://fonts.googleapis.com https://fonts.gstatic.com https://*.vercel.app https://vercel.live https://vitals.vercel-insights.com http://casadeelo.com.br http://www.casadedelo.com.br https://casadeelo.com.br https://www.casadedelo.com.br; style-src 'self' 'unsafe-inline' ${ process.env.NEXTAUTH_URL } https://fonts.googleapis.com; script-src 'self' 'unsafe-eval' 'unsafe-inline' ${ process.env.NEXTAUTH_URL } https://*.vercel.app https://vercel.live https://vitals.vercel-insights.com;`,
                    },
                ],
            },
        ]
    },
}

module.exports = nextConfig
