import React from 'react';

const ContentGrid = ({ children }) => {
    return (
        <div className="flex md:flex-row flex-col items-center md:items-start xl:ml-[4rem] xl:mr-[4rem]">
            {children}
        </div>
    );
}

export default ContentGrid;