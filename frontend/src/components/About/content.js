import React from 'react';

const Content = ({ children }) => {
    return (
        <div className='flex flex-col justify-center text-left lg:text-justify'>
            {children}
        </div>
    );
}

export default Content;