import { Html, Head, Main, NextScript } from 'next/document';

// The pages in src/pages (About, Projects, AI Gallery) need their language set here, as src/app/layout.js
// does for the homepage. Browsers use it for hyphenation (hyphens-auto on justified text) and screen readers.
export default function Document() {
    return (
        <Html lang='en'>
            <Head />
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}
