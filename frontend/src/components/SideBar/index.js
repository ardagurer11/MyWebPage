import React from 'react';
import SideBarHeader from './sideBarHeader';
import SideBarContainer from './sideBarContainer';
import SideBarCart from './sideBarCart';

const SideBar = ({ isOpen, ToggleSideBar }) => {
    return (
        <div
            // Animating grid rows 0fr -> 1fr opens the panel to exactly its content height
            className={`grid bg-dark-moss shadow-lg fixed right-0 my-[88px] mx-4 rounded-[28px] w-1/6 min-w-56 overflow-hidden transition-[grid-template-rows] duration-700 ease-in-out z-50 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        >
            <div className='min-h-0'>
                <SideBarContainer>
                    <SideBarCart cartName={'Home'} ToggleSideBar={ToggleSideBar} refName={'/'} />

                    <SideBarCart cartName={'Projects'} ToggleSideBar={ToggleSideBar} refName={'/Projects'} />
                    <SideBarCart cartName={'About'} ToggleSideBar={ToggleSideBar} refName={'/About'} />
                    <SideBarCart cartName={'AI Gallery'} ToggleSideBar={ToggleSideBar} refName={'/AI_Gallery'} />
                </SideBarContainer>
                <div className='mb-1' />
            </div>
        </div>
    );
}

export default SideBar;