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
                hostname: 'agendamento-yoga.vercel.app',
            }
        ],
    },
    async headers() {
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
                        value: `default-src 'self' ${ process.env.NEXTAUTH_URL } https://vercel.live https://vitals.vercel-insights.com; style-src 'self' 'unsafe-inline' ${ process.env.NEXTAUTH_URL } https://fonts.googleapis.com; script-src 'self' 'unsafe-eval' 'unsafe-inline' ${ process.env.NEXTAUTH_URL } https://vercel.live https://vitals.vercel-insights.com; img-src 'self' blob: data: ${ process.env.NEXTAUTH_URL } https://*.googleusercontent.com; font-src 'self' ${ process.env.NEXTAUTH_URL } https://fonts.googleapis.com https://fonts.gstatic.com;`,
                    },
                ],
            }, {
                // Matching all API routes
                source: "/api/:path*",
                headers: [
                    { key: "Access-Control-Allow-Credentials", value: "true" },
                    { key: "Access-Control-Allow-Origin", value: `${ process.env.NEXTAUTH_URL }` },
                    { key: "Access-Control-Allow-Methods", value: "GET,OPTIONS,DELETE,POST,PATCH" },
                    { key: "Access-Control-Allow-Headers", value: "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version" },
                ]
            }
        ]
    }
}

module.exports = nextConfig
