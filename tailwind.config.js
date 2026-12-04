/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: 'class',
    future: {
        // Touch screens keep :hover after a tap; apply hover styles only on
        // devices that can really hover.
        hoverOnlyWhenSupported: true
    },
    // Class names are only discovered in these files. Build class strings
    // from whole literals (not concatenated fragments) so they stay visible.
    content: [
        './templates/**/*.html',
        './static/app.js',
        './static/offline-*.js',
        './static/realtime.js',
        './static/viewport.js',
        './static/ui-scale.js'
    ],
    theme: {
        extend: {
            colors: {
                // Templates reference the `pink` scale directly (bg-pink-400 etc).
                // Overridden here with Tailwind's `sky` values so no template
                // changes are needed to re-theme: homelab blue/slate instead of
                // the stock pink/kitten branding.
                pink: {
                    50: '#f0f9ff',
                    100: '#e0f2fe',
                    200: '#bae6fd',
                    300: '#7dd3fc',
                    400: '#38bdf8',
                    500: '#0ea5e9',
                    600: '#0284c7',
                    700: '#0369a1',
                    800: '#075985',
                    900: '#0c4a6e'
                },
                primary: '#38bdf8',
                uncertain: '#fef3c7'
            }
        }
    }
};
