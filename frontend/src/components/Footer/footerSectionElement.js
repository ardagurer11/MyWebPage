import React from 'react';
import Link from 'next/link';

// whitespace-nowrap keeps the ↗ attached to the link text instead of wrapping onto its own line
const linkClasses = `whitespace-nowrap after:content-['_↗'] hover:text-vibrant-teal`;

const FooterSectionElement = ({ name, href = '/' }) => {
    if (/^(https?:|mailto:)/.test(href)) {
        const newTab = href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
        return <a className={linkClasses} href={href} {...newTab}>{name}</a>;
    }
    return <Link className={linkClasses} href={href}>{name}</Link>;
}

export default FooterSectionElement;
