import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

// The text column is clamped so it is never taller than the square image; the card's height is then set
// by the image and the padding around the image is the same on every side.
const ActionBox = ({ name, description, action, refName, image = '/retro-2.png' }) => {
    return (
        <div className="w-full max-w-xl p-4 rounded-[28px] bg-darker-soft-beige shadow-lg hover:scale-105 transition ease-in-out duration-300 my-3">
            <div className='flex flex-row'>
                <div className='shrink-0 w-[140px] h-[140px] sm:w-[150px] sm:h-[150px] bg-soft-beige mr-4 rounded-[18px] overflow-hidden'>
                    <Image
                        src={image}
                        width={150}
                        height={150}
                        alt={name}
                        className='w-full h-full'
                        style={{ objectFit: 'cover' }}
                    />
                </div>
                <div className='flex flex-col items-start justify-between flex-1 min-w-0 pr-2'>
                    <div className='w-full'>
                        <div className="text-lg leading-tight line-clamp-2 sm:text-xl sm:leading-7 sm:line-clamp-1 font-bold mb-1 sm:mb-2 text-soft-beige" title={name}>
                            {name}
                        </div>
                        <div className="line-clamp-2 sm:line-clamp-3 text-sm text-soft-beige">
                            {description}
                        </div>
                    </div>
                    <Link className="text-vibrant-teal py-1 font-medium hover:opacity-50 px-4 rounded-full bg-soft-beige" href={refName}>
                        {action}
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default ActionBox;
