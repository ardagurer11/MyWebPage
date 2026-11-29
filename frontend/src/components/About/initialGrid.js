import React from 'react';

const InitialGrid = ({ children }) => {
    return (
        <div className='flex xl:flex-row flex-col items-stretch xl:items-start my-[10rem] mx-6 sm:mx-[4rem] justify-center'>
            {children}
        </div>
    );
}

export default InitialGrid;