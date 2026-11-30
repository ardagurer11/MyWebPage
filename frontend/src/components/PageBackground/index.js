import React from 'react';

// The ribbon painting behind every page. It stays fixed to the screen while the content scrolls over it.
// - The browser loads only the image closest to the screen's shape: tall (9:16) for phones, 3:4 for upright
//   tablets, wide (16:9) for everything else. The cut-offs sit halfway between those shapes.
// - It's position: fixed rather than background-attachment: fixed, which iPhone Safari ignores.
// - h-lvh (the screen's height with the browser toolbar hidden) stops it resizing as a phone's toolbar
//   shows and hides while scrolling.
// - -z-10 puts it under the page content but over the page's cream, as long as the page's <main> has
//   `isolate` (its own stacking context).
const PageBackground = () => (
    <div aria-hidden='true' className='pointer-events-none fixed top-0 left-0 w-full h-lvh -z-10 opacity-15'>
        <picture className='block w-full h-full'>
            <source media='(max-aspect-ratio: 13/20)' srcSet='/backgrounds/ribbon-tall.webp' />
            <source media='(max-aspect-ratio: 8/7)' srcSet='/backgrounds/ribbon-portrait.webp' />
            {/* A plain <img>: next/image can't pick between differently shaped images like <picture> does */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src='/backgrounds/ribbon-wide.webp' alt='' className='w-full h-full object-cover' />
        </picture>
    </div>
);

export default PageBackground;
