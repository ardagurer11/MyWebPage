"use client"

import React, { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Image from 'next/image';
import '../../app/globals.css'
import Footer from '@/components/Footer';
import Lightbox from '@/components/AI_Gallery/lightBox';
import { getGalleryImages, isSupabaseConfigured } from '@/lib/supabase';

// Column count by minimum screen width, matching Tailwind's sm / lg / xl breakpoints
const COLUMN_BREAKPOINTS = [[1280, 5], [1024, 4], [640, 3]];
const PLACEHOLDER_HEIGHTS = ['h-64', 'h-40', 'h-52', 'h-40', 'h-52', 'h-64', 'h-52', 'h-64', 'h-40', 'h-52'];

function useColumnCount() {
    const [count, setCount] = useState(2);
    useEffect(() => {
        const queries = COLUMN_BREAKPOINTS.map(([minWidth, columns]) => [window.matchMedia(`(min-width: ${minWidth}px)`), columns]);
        const update = () => setCount(queries.find(([query]) => query.matches)?.[1] ?? 2);
        update();
        queries.forEach(([query]) => query.addEventListener('change', update));
        return () => queries.forEach(([query]) => query.removeEventListener('change', update));
    }, []);
    return count;
}

const AI_Gallery = () => {
    const columnCount = useColumnCount();
    const [gallery, setGallery] = useState([]);
    const [status, setStatus] = useState('loading'); // loading | ready | error
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Load from Supabase in the browser, so new uploads appear without rebuilding the site
    useEffect(() => {
        getGalleryImages()
            .then((images) => {
                setGallery(images);
                setStatus('ready');
            })
            .catch((error) => {
                console.error(error);
                setStatus('error');
            });
    }, []);

    const openLightbox = (index) => {
        setIsLightboxOpen(true);
        setCurrentImageIndex(index);
    };

    const closeLightbox = () => {
        setIsLightboxOpen(false);
    };

    // Deal the tiles into columns left to right, so the newest items fill the top row
    const items = status === 'loading' ? PLACEHOLDER_HEIGHTS.map((placeholder) => ({ placeholder })) : gallery;
    const columns = Array.from({ length: columnCount }, () => []);
    items.forEach((item, index) => columns[index % columnCount].push({ item, index }));

    // One gallery tile: an image, or a video showing its first frame (or poster)
    const renderTile = (image, index) => (
        <button
            key={image.id}
            className='group relative block w-full hover:scale-105 transition-transform duration-300 ease-in-out'
            onClick={() => openLightbox(index)}
            // Silent video preview on mouse hover (the caption overlay covers the video, so listen on the tile)
            onPointerEnter={(e) => e.pointerType === 'mouse' && e.currentTarget.querySelector('video')?.play().catch(() => {})}
            onPointerLeave={(e) => e.pointerType === 'mouse' && e.currentTarget.querySelector('video')?.pause()}
        >
            {image.type === 'video' ? (
                <>
                    {/* Shows the poster, or the first frame (#t=0.1 makes iOS draw it); previews on mouse hover */}
                    <video
                        src={image.poster ? image.url : `${image.url}#t=0.1`}
                        poster={image.poster || undefined}
                        muted
                        loop
                        playsInline
                        preload='metadata'
                        aria-label={image.title || image.description || 'AI-generated video'}
                        className='block w-full rounded-[28px] bg-muted-coral shadow-lg z-10'
                    />
                    <span className='absolute top-3 right-3 z-30 flex items-center justify-center w-9 h-9 rounded-full bg-black bg-opacity-60 text-white' aria-hidden='true'>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 ml-0.5"><path d="M8 5v14l11-7z" /></svg>
                    </span>
                </>
            ) : (
                <img
                    src={image.url}
                    alt={image.title || image.description || 'AI-generated image'}
                    loading='lazy'
                    className='block w-full rounded-[28px] bg-muted-coral aspect-auto shadow-lg z-10'
                />
            )}
            <div className="absolute bottom-0 inset-0 flex items-end justify-center w-full z-20" >
                {/* Use before pseudo-element for the background */}
                <div className="absolute inset-0 bg-gradient-to-t from-black from-30% to-transparent rounded-b-[28px] opacity-0 group-hover:opacity-80 transition-opacity duration-300 ease-in-out"></div>
                <p className="relative text-white text-center px-2 line-clamp-2 mb-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out z-30">
                    {image.title || image.description || 'No description'}
                </p>
            </div>
        </button>
    );

    return (
        <main className="flex min-h-screen flex-col bg-soft-beige">
            <div className="absolute top-0 left-0 w-full h-full opacity-15">
                <Image
                    src={'/bg.png'}
                    alt=""
                    quality={100}
                    fill // Changed to fill for covering the entire area

                />
            </div>
            <Header />
            <div className='flex mx-6 md:mx-[4rem] xl:mx-[8rem] my-[8rem]'>
                {isLightboxOpen && (
                    <Lightbox
                        images={gallery}
                        initialIndex={currentImageIndex}
                        onClose={closeLightbox}
                        isOpen={isLightboxOpen}
                    />
                )}
                <div className='flex flex-col w-full z-10'>
                    <div className='text-4xl font-bold mb-[4rem]'>
                        My Gallery
                    </div>

                    {status === 'error' && (
                        <p className='text-lighter-dark-moss'>
                            {isSupabaseConfigured
                                ? "The gallery couldn't be loaded right now. Please try again later."
                                : "The gallery isn't connected to Supabase yet."}
                        </p>
                    )}
                    {status === 'ready' && gallery.length === 0 && (
                        <p className='text-lighter-dark-moss'>No images yet.</p>
                    )}

                    {/* Masonry as flex columns rather than CSS columns: Safari draws videos inside CSS
                        columns in the wrong place (in the first column, overlapping the footer) */}
                    <div className="flex items-start gap-4">
                        {columns.map((column, columnIndex) => (
                            <div key={columnIndex} className="flex flex-col gap-4 flex-1 min-w-0">
                                {column.map(({ item, index }) => item.placeholder ? (
                                    // Placeholder tiles while the images load
                                    <div key={index} className={`w-full rounded-[28px] bg-muted-coral opacity-30 animate-pulse ${item.placeholder}`} />
                                ) : renderTile(item, index))}
                            </div>
                        ))}
                    </div>
                </div>

            </div>
            <Footer />
        </main>
    );
}

export default AI_Gallery;
