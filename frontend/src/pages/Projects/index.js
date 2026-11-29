import React from 'react';
import Header from '@/components/Header';
import Image from 'next/image';

import "../../app/globals.css";
import TwoGrid from '@/components/LandingPage/twoGrid';
import ActionBox from '@/components/Projects/actionBox';
import Footer from '@/components/Footer';
import { getGithubProjects, githubProfileUrl } from '@/lib/github';

// Runs at build time (and on each request in `next dev`), so the static export includes the repos
export async function getStaticProps() {
    try {
        return { props: { projects: await getGithubProjects(), error: null, profileUrl: githubProfileUrl } };
    } catch (error) {
        // Fail the production build loudly rather than deploy an empty Projects page
        if (process.env.NODE_ENV === 'production') throw error;
        return { props: { projects: [], error: error.message, profileUrl: githubProfileUrl } };
    }
}

const Projects = ({ projects, error, profileUrl }) => {
    return (
        <main className="flex min-h-screen flex-col bg-soft-beige">
            <div className="absolute top-0 left-0 w-full h-full opacity-15 z-0">
                <Image
                    src={'./bg.png'}
                    quality={100}
                    fill // Changed to fill for covering the entire area

                />
            </div>
            <Header />

            {/* Narrower margins at xl, where two cards per row start, so both card buttons fit on one line */}
            <div className="mx-6 md:mx-[8rem] xl:mx-[4rem] 2xl:mx-[8rem] my-[8rem] z-10">
                <div className='text-4xl font-bold mb-[4rem]'>Projects</div>
                {error && (
                    <p className='mb-8 text-darker-muted-coral'>
                        Couldn&apos;t load projects from GitHub ({error}).
                    </p>
                )}
                <div className='grid grid-cols-1 xl:grid-cols-2 z-10 gap-8'>
                    {projects.map((project) => (
                        <ActionBox
                            key={project.name}
                            image_src={project.image}
                            title={project.title}
                            description={project.description}
                            meta={project.language}
                            buttons={[
                                { text: 'View on GitHub', href: project.url },
                                { text: 'Learn More', href: `/Projects/${project.name}`, variant: 'dark' },
                            ]}
                        />
                    ))}
                </div>
                <a className='inline-block mt-8 font-semibold text-vibrant-teal hover:underline after:content-["_↗"]' href={profileUrl} target='_blank' rel='noopener noreferrer'>
                    See everything on GitHub
                </a>
            </div>
            <Footer />
        </main>
    );
}

export default Projects;