// /** @type {import('next').NextConfig} */
// const nextConfig = {
//     // Enable built-in styled-components support (no Babel needed)
//     compiler: {
//         styledComponents: {
//             ssr: true,
//             displayName: true,
//             fileName: false, // Set to true if you want CSS-in-JS debug info
//             pure: true, // Enable dead code elimination
//             cssProp: true // Enable the 'css' prop
//         }
//     },
//     // Optional: If you need other compiler features
//     experimental: {
//         appDir: true // Only if using App Router
//     }
// };

// export default nextConfig;


/** @type {import('next').NextConfig} */
const nextConfig = {
    // Enable built-in styled-components support
    compiler: {
        styledComponents: {
            ssr: true,
            displayName: true,
            fileName: false, // Set to true if you want CSS-in-JS debug info
            pure: true, // Enable dead code elimination
            cssProp: true // Enable the 'css' prop
        }
    },
    // Remove the experimental.appDir flag as it's no longer needed
    // The App Router is now stable in Next.js 13.4+
    
    // Redirect legacy URLs to current pages
    async redirects() {
        return [
            // Redirect old course URLs to current programs
            {
                source: '/our-courses',
                destination: '/',
                permanent: true,
            },
            {
                source: '/training-courses',
                destination: '/',
                permanent: true,
            },
            {
                source: '/courses/second-language',
                destination: '/programs/frontend',
                permanent: true,
            },
            // Redirect tag/category pages to home page
            {
                source: '/tag/:slug*',
                destination: '/',
                permanent: true,
            },
            {
                source: '/category/:slug*',
                destination: '/',
                permanent: true,
            },
            {
                source: '/type/:slug*',
                destination: '/',
                permanent: true,
            },
            // Redirect team pages to about page
            {
                source: '/team/:slug*',
                destination: '/about',
                permanent: true,
            },
            // Redirect old date-based URLs to home
            {
                source: '/2018/:slug*',
                destination: '/',
                permanent: true,
            },
            // Redirect podcast to home
            {
                source: '/teachers-podcast-6',
                destination: '/',
                permanent: true,
            },
            // Redirect specific legacy pages
            {
                source: '/layouts/elementor-header-home-1',
                destination: '/',
                permanent: true,
            },
            {
                source: '/spend-one-study-day-at-our-office',
                destination: '/about',
                permanent: true,
            },
            {
                source: '/a-few-tips-on-french-speaking-test',
                destination: '/',
                permanent: true,
            },
        ];
    },
};

export default nextConfig;