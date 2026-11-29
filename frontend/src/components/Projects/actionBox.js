import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const buttonVariants = {
    light: "bg-soft-beige hover:opacity-50 text-vibrant-teal",
    dark: "bg-dark-moss hover:bg-lighter-dark-moss text-soft-beige",
};

// External links open in a new tab; internal ones use Next's client-side navigation
const CardButton = ({ text, href, variant = 'light' }) => {
    const className = `${buttonVariants[variant]} py-2 px-4 rounded-full transition ease-in-out duration-300`;
    return /^https?:\/\//.test(href)
        ? <a className={className} href={href} target="_blank" rel="noopener noreferrer">{text}</a>
        : <Link className={className} href={href}>{text}</Link>;
};

const ActionBox = ({ image_src, title, description, meta, buttons = [] }) => {
    return (
        <div className="bg-muted-coral shadow-lg rounded-[28px] overflow-hidden flex flex-col sm:flex-row">
            {/* Image is flush with the card edge: a banner on top on phones, the full left side from sm up */}
            <div className="relative shrink-0 w-full aspect-[2/1] sm:aspect-auto sm:w-[200px] sm:min-h-[200px] bg-soft-beige">
                <Image
                    src={image_src}
                    alt={title}
                    fill
                    sizes="(min-width: 640px) 200px, 100vw"
                    className="object-cover"
                />
            </div>
            <div className="flex flex-col justify-between p-6 min-w-0">
                {/* Fixed-height text blocks keep every card the same height: one-line title,
                    a language line, and a two-line description whose space stays reserved when empty */}
                <div className="flex flex-col">
                    <div className="text-2xl font-bold mb-2 text-soft-beige truncate" title={title}>{title}</div>
                    <div className="h-5 text-sm font-medium text-soft-beige mb-2">{meta}</div>
                    <p className="h-12 mb-6 line-clamp-2 text-soft-beige opacity-50">{description}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    {buttons.map((button) => <CardButton key={button.text} {...button} />)}
                </div>
            </div>
        </div>
    );
}

export default ActionBox;
