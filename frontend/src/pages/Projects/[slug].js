import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getGithubRepos, getGithubProject } from '@/lib/github';

import "../../app/globals.css";

// One page per repo shown on the Projects page, generated at build time (required for the static export)
export async function getStaticPaths() {
    const repos = await getGithubRepos();
    return {
        paths: repos.map((repo) => ({ params: { slug: repo.name } })),
        fallback: false,
    };
}

export async function getStaticProps({ params }) {
    const project = await getGithubProject(params.slug);
    if (!project) return { notFound: true };
    return { props: { project } };
}

const buttonClasses = 'px-5 py-3 bg-dark-moss hover:bg-lighter-dark-moss rounded-[28px] font-semibold text-soft-beige transition ease-in-out duration-300 shadow-lg';

const ProjectPage = ({ project }) => {
    return (
        <main className="flex min-h-screen flex-col bg-soft-beige">
            <div className="absolute top-0 left-0 w-full h-full opacity-15 z-0">
                <Image
                    src={'/bg.png'}
                    alt=""
                    quality={100}
                    fill
                />
            </div>
            <Header />

            <div className="w-full max-w-4xl mx-auto px-6 my-[8rem] z-10">
                <Link href="/Projects" className="font-semibold text-vibrant-teal hover:underline">
                    ← All projects
                </Link>

                <h1 className="text-4xl font-bold mt-6 mb-3">{project.title}</h1>
                {project.language && (
                    <div className="font-medium text-lighter-dark-moss mb-6">{project.language}</div>
                )}

                <div className="flex flex-wrap gap-3 mb-12">
                    <a className={buttonClasses} href={project.url} target="_blank" rel="noopener noreferrer">
                        View on GitHub
                    </a>
                    {project.homepage && (
                        <a className={buttonClasses} href={project.homepage} target="_blank" rel="noopener noreferrer">
                            Live Demo
                        </a>
                    )}
                </div>

                {project.html ? (
                    // README HTML comes from GitHub's API, which sanitizes it the same way github.com does
                    <article
                        className="prose prose-lg max-w-none break-words bg-soft-beige rounded-[28px] shadow-lg p-6 md:p-10
                            prose-headings:text-dark-moss prose-a:text-vibrant-teal prose-strong:text-dark-moss
                            prose-img:inline prose-img:rounded-lg prose-table:block prose-table:overflow-x-auto
                            prose-pre:bg-dark-moss prose-code:before:content-none prose-code:after:content-none [&_.anchor]:hidden"
                        dangerouslySetInnerHTML={{ __html: project.html }}
                    />
                ) : (
                    <p className="text-lighter-dark-moss">{project.description || 'This project has no README yet.'}</p>
                )}
            </div>
            <Footer />
        </main>
    );
}

export default ProjectPage;
