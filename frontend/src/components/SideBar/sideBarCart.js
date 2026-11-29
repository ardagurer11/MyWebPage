import React from 'react';
import Link from 'next/link';

const SideBarCart = ({ cartName, ToggleSideBar, refName }) => {
    return (
        // Links navigate without a full page reload, so close the menu explicitly
        <Link className='py-2 px-8 my-1 mx-2 hover:bg-lighter-dark-moss rounded-full flex whitespace-nowrap transition-all duration-300 ease-in-out' onClick={() => ToggleSideBar(false)} href={refName}>
            <div className='text-soft-beige font-bold'>
                {cartName}
            </div>
        </Link>
    );
}

export default SideBarCart;
