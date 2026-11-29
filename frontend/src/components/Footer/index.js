import React from 'react';
import FooterGridSection from './footerGridSection';
import FooterSectionHeader from './footerSectionHeader';
import FooterSectionElement from './footerSectionElement';


const Footer = () => {
    return (
        <div className='flex justify-center bottom-0 border-t border-muted-coral mx-[1rem]'>
            {/* One centered column on phones, 2 columns from sm, 3 from md (narrower columns can't fit the email) */}
            <div className='w-[calc(100%-2rem)] mt-6 mb-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
                <FooterGridSection>
                    <FooterSectionHeader name={'Social Media'} />
                    <FooterSectionElement name={'Twitter'} />
                    <FooterSectionElement name={'Instagram'} />
                    <FooterSectionElement name={'Github'} href={'https://github.com/ardagurer11'} />
                    <FooterSectionElement name={'LinkedIn'} href={'https://www.linkedin.com/in/arda-gurer-8a2236131'} />
                </FooterGridSection>
                <FooterGridSection>
                    <FooterSectionHeader name={'Sitemap'} />
                    <FooterSectionElement name={'Home'} href={'/'} />
                    <FooterSectionElement name={'Projects'} href={'/Projects'} />
                    <FooterSectionElement name={'About'} href={'/About'} />
                    <FooterSectionElement name={'AI Gallery'} href={'/AI_Gallery'} />
                </FooterGridSection>
                <FooterGridSection>
                    <FooterSectionHeader name={'Contact'} />
                    <FooterSectionElement name={'ardagurerr97@gmail.com'} href={'mailto:ardagurerr97@gmail.com'} />
                </FooterGridSection>
            </div>
        </div>
    );
}

export default Footer;
