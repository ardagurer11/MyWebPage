import React from 'react';

const Sidebar = ({ children }) => {
    return (
        <div className='flex flex-col items-start justify-center h-full xl:w-[18rem] xl:shrink-0 xl:ml-[2rem]'>
            {children}
        </div>
    );
}

export default Sidebar;