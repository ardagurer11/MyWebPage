import React from 'react';

const ThreeGrid = ({ children }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 mx-6 sm:mx-[4rem] z-10">
            {children}
        </div>
    );
}

export default ThreeGrid;