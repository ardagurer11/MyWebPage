import React from 'react';

// A small pill used for the skills list in the About page sidebar
const SidebarTag = ({ name }) => {
    return (
        <span className='inline-block px-3 py-1 rounded-full bg-dark-moss text-soft-beige text-sm'>
            {name}
        </span>
    );
}

export default SidebarTag;
