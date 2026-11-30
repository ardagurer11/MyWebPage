import { Html, Head, Main, NextScript } from 'next/document';

// The pages in src/pages (About, Projects, AI Gallery) need their language and site icons set here, as
// src/app/layout.js does for the homepage. Browsers use the language for hyphenation (hyphens-auto on
// justified text) and screen readers. The icons are the circuit-chip emblem in src/app (icon.svg, plus
// favicon.ico for browsers without SVG icons and apple-icon.png for the iPhone home screen).
export default function Document() {
    return (
        <Html lang='en'>
            <Head>
                <link rel='icon' href='/favicon.ico' sizes='any' />
                <link rel='icon' type='image/svg+xml' href='/icon.svg' />
                <link rel='apple-touch-icon' sizes='180x180' href='/apple-icon.png' />
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}
