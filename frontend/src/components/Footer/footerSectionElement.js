import React from 'react';
import Link from 'next/link';

const linkClasses = 'hover:text-vibrant-teal';

const FooterSectionElement = ({ name, href = '/' }) => {
    if (/^(https?:|mailto:)/.test(href)) {
        const newTab = href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
        return <a className={linkClasses} href={href} {...newTab}>{name}</a>;
    }
    return <Link className={linkClasses} href={href}>{name}</Link>;
}

export default FooterSectionElement;
