import React from 'react'
import Link from 'next/link'

const LogoCart = () => {
    return (
        <Link href='/' className='block px-3 mx-2 md:mx-4'>
            <div className='text-soft-beige font-bold text-xl whitespace-nowrap'>
                Arda Gürer
            </div>
        </Link>
     );
}

export default LogoCart;
