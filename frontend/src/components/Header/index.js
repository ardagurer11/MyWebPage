"use client"

import React, { useState, useRef, useEffect } from 'react';
import HeaderContainer from './headerContainer';
import HeaderCart from './headerCart';
import LogoCart from './logoCart';
import HamburgerCart from './hamburgerCart';
import SideBar from '../SideBar';

// Define a Header component using an arrow function
// showBlur: the fading blur under the header, for pages whose content scrolls beneath it
const Header = ({ showBlur = true }) => {
    const [sideBarSwitch, setSideBarSwitch] = useState(false)

    const hamburgerRef = useRef(null)
    const sideBarRef = useRef(null)

    const ToggleSideBar = (status) => {
        setSideBarSwitch(status)
    }

    // While the menu is open, close it on a click/tap outside of it or on Escape.
    // The hamburger button is excluded because its own onClick already toggles.
    useEffect(() => {
        if (!sideBarSwitch) return

        const handlePointerDown = (e) => {
            if (!hamburgerRef.current?.contains(e.target) && !sideBarRef.current?.contains(e.target)) {
                setSideBarSwitch(false)
            }
        }
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setSideBarSwitch(false)
        }

        document.addEventListener('pointerdown', handlePointerDown)
        document.addEventListener('keydown', handleKeyDown)
        return () => {
            document.removeEventListener('pointerdown', handlePointerDown)
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [sideBarSwitch])

    return (
        <div className='flex justify-center'>
            {/* Blurs and tints content scrolling under the header: full strength down to the bar's bottom edge
                (68px on phones, 72px from md), then fading out to 128px.
                Sits under the header, menu and lightbox (z-50) and ignores clicks. */}
            {showBlur && (
                <div
                    aria-hidden='true'
                    className='pointer-events-none fixed inset-x-0 top-0 h-32 z-40 backdrop-blur-md bg-gradient-to-b from-soft-beige/80 via-soft-beige/40 to-transparent [mask-image:linear-gradient(to_bottom,black_68px,transparent)] md:[mask-image:linear-gradient(to_bottom,black_72px,transparent)]'
                />
            )}
            {/* The bar is 52px tall on phones, set by the 40px menu button plus its 6px inset;
                from md the links set its height (56px) and the button sits 8px in */}
            <div className='flex flex-row bg-dark-moss fixed items-center justify-between w-[calc(100%-2rem)] my-4 rounded-full shadow-lg z-50'>
                <div className='flex flex-row items-center'>
                    <div className=''>
                        <LogoCart />
                    </div>
                    <div className='border-[0.5px] border-soft-beige py-5 mr-4 hidden md:flex' />
                    <HeaderContainer>
                        <HeaderCart cartName={'Home'} refName={'/'} />
                        <HeaderCart cartName={'Projects'} refName={'/Projects'} />
                        <HeaderCart cartName={'About'} refName={'/About'} />
                        <HeaderCart cartName={'AI Gallery'} refName={'/AI_Gallery'} />
                    </HeaderContainer>
                </div>
                <div className='py-1.5 mr-1.5 md:py-0 md:mr-2' ref={hamburgerRef}>
                    <HamburgerCart ToggleSideBar={ToggleSideBar} isOpen={sideBarSwitch} />
                </div>
            </div>
            <div ref={sideBarRef}>
                <SideBar isOpen={sideBarSwitch} ToggleSideBar={ToggleSideBar} />
            </div>
        </div>


    );
};

export default Header;