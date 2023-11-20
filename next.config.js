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
                        value: `
                        default-src 'self' ${ process.env.NEXTAUTH_URL };
                        img-src 'self' ${ process.env.NEXTAUTH_URL } https://*.googleusercontent.com;
                        script-src 'self' 'unsafe-eval' ${ process.env.NEXTAUTH_URL };
                        font-src 'self' ${ process.env.NEXTAUTH_URL }  https://fonts.googleapis.com  https://fonts.gstatic.com;
                        style-src 'self' ${ process.env.NEXTAUTH_URL } https://fonts.googleapis.com;
                        connect-src 'self' ${ process.env.NEXTAUTH_URL };
                        base-uri 'self' ${ process.env.NEXTAUTH_URL };
                        form-action 'self' ${ process.env.NEXTAUTH_URL };
                        manifest-src 'self' ${ process.env.NEXTAUTH_URL };
                        object-src 'self' ${ process.env.NEXTAUTH_URL };
                        `,
                    },
                ],
            },
        ]
    },
}

module.exports = nextConfig
