import React from 'react';

const Content = ({ children }) => {
    return (
        <div className='flex flex-col justify-center text-justify hyphens-auto'>
            {children}
        </div>
    );
}

export default Content;