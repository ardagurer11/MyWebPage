import React from 'react';

const FooterGridSection = ({ children }) => {
    return (
        <div className='flex flex-col items-center'>
            {/* Centered text on phones so all groups share one axis. From sm, left-aligned text; in the 2-column
                layout a fixed width makes the groups stacked in the same column share a left edge */}
            <div className='flex justify-start flex-col items-center text-center sm:items-start sm:text-left sm:w-56 lg:w-auto'>
                {children}
            </div>
        </div>
    );
}

export default FooterGridSection;