import React from 'react';
import Link from 'next/link';

const HeaderCart = ({ cartName, refName }) => {
    return (
        <Link className='py-2 px-3 my-2 mx-1 hover:bg-lighter-dark-moss rounded-full transition-all duration-500 ease-in-out' href={refName}>
            <div className='text-soft-beige font-bold'>
                {cartName}
            </div>
        </Link>
    );
}

export default HeaderCart;
