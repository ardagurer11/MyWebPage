import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import "../../app/globals.css"
import Footer from '@/components/Footer';
import InitialGrid from '@/components/About/initialGrid';
import ContentGrid from '@/components/About/contentGrid';
import Content from '@/components/About/content';
import Sidebar from '@/components/About/sidebar';
import SidebarIntroBox from '@/components/About/sidebarIntroBox';
import SidebarIntroHeader from '@/components/About/sidebarIntroHeader';
import SidebarIntroElement from '@/components/About/sidebarIntroElement';
import SidebarContentBox from '@/components/About/sidebarContentBox';
import SidebarTag from '@/components/About/sidebarTag';

// ---- Content (from the CV). Edit these lists to update the page. ----

const intro = "I'm an AI engineer and researcher based in London. I build AI systems that people actually use, from LLM applications running in production to research on real-time video generation. For over two years at Ford Otosan I designed, built and owned internal AI and data products that teams across the company relied on, including an LLM assistant that cut vehicle diagnosis time by a third and saved $350K. My MSc research focuses on real-time, identity-preserving portrait video generation from a single photo. I work across the full stack, from data pipelines and model training to back-end services and user-facing interfaces, and I move easily between research and product.";

const experience = [
    {
        name: 'Ford Otosan',
        place: 'Istanbul, Turkey',
        title: 'Data Analyst & Scientist',
        dates: 'March 2023 – June 2025',
        summary: "Ford Otosan is a joint venture of Ford and Koç Holding, and Ford's largest commercial vehicle manufacturer in Europe. I worked across data analytics and software engineering, designing, building and owning three internal products end to end, from user research and design to launch, training and ongoing improvement.",
        details: [
            { lead: 'ServiceGPT', text: 'After sitting with service technicians to learn how they diagnose vehicle faults, I built an LLM-powered RAG assistant (Python, Flask, React, LangChain, OpenAI APIs) that answers their questions from thousands of service documents. Rolled out in Turkey and Romania, it cut diagnosis time by a third, saved $350K, and was a top 8 finalist at the 2024 Henry Ford Technology Awards.' },
            { lead: 'AI Technical Coach', text: 'An agentic LLM assistant (LangChain, LangGraph, Azure AI services) for light commercial vehicle teams. Given an issue number, it calls tools to query the issue database, and it searches design requirements and technical documents stored in SharePoint. Restructuring the source documents improved retrieval and cut the time spent searching for documents by 80%.' },
            { lead: 'Health Check', text: "A fleet monitoring application (Python, Flask, React) on five Databricks databases refreshed several times a day, adopted by service, warranty, sales and data analytics teams. It showed the connectivity rate falling as the fleet grew; I traced this to a years-old vehicle cap in the mobile carrier's contract, and the issue was resolved with the carrier using evidence from the tool." },
            { lead: 'Feedback and adoption', text: 'Built a database that logged every chatbot query and answer, session length, conversation depth and in-app bug reports, and used it to decide what to improve next. Ran live demos and training sessions for technicians and stakeholders.' },
            { lead: 'Impact on the role', text: "The pace and breadth of these applications led the team to expand the role's job description to include full-stack development." },
        ],
    },
    {
        name: 'Inveon',
        place: 'Istanbul, Turkey',
        title: 'Cross-Platform Mobile Developer',
        dates: 'May 2019 – December 2019',
        details: [
            'Upgraded two e-commerce React Native applications to the latest version, updating npm dependencies, writing custom classes, setting up CI/CD pipelines, fixing bugs and running usability testing.',
            'Integrated the React Native front ends with a .NET backend, and worked with back-end developers, designers and cross-functional teams to ship new features to tight deadlines.',
        ],
    },
    {
        name: 'Keskinoğlu Poultry',
        place: 'Manisa, Turkey',
        title: 'IT Intern',
        dates: 'May 2019 – July 2019',
        details: ['Configured and managed Windows servers from initial installation to full deployment, with a focus on performance and security.'],
    },
    {
        name: 'CPM Software',
        place: 'Istanbul, Turkey',
        title: 'Data Analytics Intern',
        dates: 'June 2018 – August 2018',
        details: ['Built and optimised a SQL reporting infrastructure that provided real-time insights, tuning queries for efficient data retrieval and analysis.'],
    },
];

// Topic-level text for now; the detailed version is in private/research-full-version.md (git-ignored).
const research = [
    {
        name: 'Real-time portrait video generation',
        dates: 'MSc research · Queen Mary University of London',
        summary: 'Generating photorealistic video of a person from a single photo, in real time, while keeping their identity consistent. The work combines 3D face models with large video diffusion models.',
        // Keep this generic (no venue, title or results) while the paper is under anonymous review
        note: <>This work is currently under peer review, so I can&apos;t share more detail publicly yet. Please <a className='text-vibrant-teal hover:underline' href='mailto:ardagurerr97@gmail.com'>get in touch</a> if you&apos;d like to know more.</>,
    },
];

const projects = [
    {
        name: 'Renaissance Diffusion',
        href: '/Projects/renaissance-diffusion',
        title: 'latent diffusion model trained from scratch',
        summary: 'Collected and cleaned 69,798 paintings from WikiArt and five museum archives, trained a 326M-parameter latent diffusion model from scratch, and packaged it as an installable Python library with command-line tools for text-to-image, image-to-image and looping video. The weights are published on Hugging Face.',
    },
    {
        name: 'Mars Surface GAN',
        href: '/Projects/mars-surface-gan',
        title: 'generative model of Martian terrain',
        summary: 'A WGAN-GP trained from scratch on 1,202 NASA Curiosity rover photos that generates 512×512 Martian terrain and seamless looping videos. Trained for about 58 hours on an NVIDIA DGX Spark; the model is published on Hugging Face.',
    },
    {
        name: 'Brain MRI Segmentation',
        href: '/Projects/brain-mri-segmentation',
        title: '3D medical image segmentation',
        summary: 'Segmented brain tissue in 3D MRI scans with U-Net variants and a pretrained SwinUNETR (MONAI). Controlled experiments, changing one factor at a time under leave-one-subject-out cross-validation, raised the test Dice score from 0.699 to 0.798.',
    },
    {
        name: 'Speech Emotion and Gender',
        href: '/Projects/speech-emotion-gender',
        title: 'testing a hypothesis in speech recognition',
        summary: "Tested whether knowing a speaker's gender improves emotion recognition, using wav2vec2 and multi-task models under 6-fold actor-independent cross-validation, and concluded that the gain fell within fold-to-fold variance.",
    },
    {
        name: 'Neuro-Symbolic Planner',
        href: '/Projects/neuro-symbolic-planner',
        title: 'combining learned and symbolic AI',
        summary: 'One system linking learned representations with symbolic planning: skip-gram embeddings, an evolution strategy, CLIP-style contrastive alignment and an A* planner over PDDL domains.',
    },
];

const education = [
    {
        name: 'Queen Mary University of London',
        place: 'London, UK',
        title: 'MSc Artificial Intelligence, Distinction',
        dates: 'September 2025 – September 2026',
        details: [
            'Dissertation in computer vision and video diffusion.',
            'Highest marks: Introduction to Computer Vision (92.8), Artificial Intelligence (83.5), Natural Language Processing (77.9).',
        ],
    },
    {
        name: 'Purdue University',
        place: 'West Lafayette, IN, USA',
        title: 'BSc Computer Science (Machine Intelligence)',
        dates: 'August 2016 – May 2022',
        details: ["Dean's List: Spring 2017, Spring 2020, Spring 2021."],
    },
    {
        name: "Lycée Saint Joseph d'Istanbul",
        place: 'Istanbul, Turkey',
        title: 'French Baccalaureate (Math & Science)',
        dates: 'September 2011 – June 2016',
    },
];

const skills = [
    { group: 'Generative AI and LLMs', items: ['LLMs', 'RAG', 'AI agents and tool calling', 'LangChain', 'LangGraph', 'Semantic search', 'LLM monitoring', 'OpenAI APIs', 'Azure AI services'] },
    { group: 'Machine learning and computer vision', items: ['PyTorch', 'Hugging Face Diffusers', 'scikit-learn', 'Video and image diffusion', 'LoRA fine-tuning', 'ControlNet', 'GANs', '3D face models (FLAME)', 'Segmentation', 'OpenCV'] },
    { group: 'Training and inference', items: ['NVIDIA B200 and DGX Spark', 'Mixed precision (FP8, bf16)', 'KV caching', 'Experiment design', 'Ablation studies', 'Cross-validation'] },
    { group: 'Software engineering', items: ['Python (Flask)', 'TypeScript', 'JavaScript', 'React', 'React Native', 'Next.js', 'Node.js', 'REST APIs', 'Java', 'C', 'C++', 'R', 'Git', 'CI/CD'] },
    { group: 'Data', items: ['SQL', 'Databricks', 'PySpark', 'Pandas', 'NumPy', 'MongoDB', 'Neo4j', 'Plotly', 'Matplotlib'] },
    { group: 'Ways of working', items: ['User research', 'Rapid prototyping', 'Demos and training', 'Stakeholder communication', 'Agentic coding (Claude Code)'] },
];

const awards = [
    'Top 8 finalist, 2024 Henry Ford Technology Awards, for ServiceGPT',
    'MSc in Artificial Intelligence with Distinction, Queen Mary University of London, 2026',
    "Dean's List, Purdue University: Spring 2017, Spring 2020, Spring 2021",
];

// ---- Layout ----

const linkClasses = 'text-vibrant-teal hover:underline';

const Section = ({ id, title, className = 'mt-[3rem]', children }) => (
    <div id={id} className={`flex flex-col scroll-mt-28 ${className}`}>
        <div className='text-2xl font-bold mb-4'>{title}</div>
        {children}
    </div>
);

const Entry = ({ name, href, place, title, dates, summary, note, details = [] }) => (
    <div className='mb-[2rem] last:mb-0'>
        <div className='text-lg mb-[0.5rem]'>
            {href
                ? <Link href={href} className='font-bold hover:text-vibrant-teal'>{name}</Link>
                : <span className='font-bold'>{name}</span>}
            {place && `, ${place}`}
            {title && ` — ${title}`}
        </div>
        {dates && <div className='text-sm opacity-50'>{dates}</div>}
        {summary && <p className='text-sm opacity-75 mt-2'>{summary}</p>}
        {note && <p className='text-sm italic opacity-75 mt-2'>{note}</p>}
        {details.length > 0 && (
            <ul className='list-disc pl-5 mt-2 space-y-1 text-sm opacity-75'>
                {details.map((detail) => typeof detail === 'string'
                    ? <li key={detail}>{detail}</li>
                    : <li key={detail.lead}><span className='font-semibold'>{detail.lead}.</span> {detail.text}</li>)}
            </ul>
        )}
    </div>
);

const About = () => {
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
            <div className='relative z-[10]'>
                <Header />
                <InitialGrid>
                    <ContentGrid>
                        <Content>
                            <div className='flex flex-col mt-[2rem]'>
                                <div className='text-4xl font-bold mb-[0.5rem]'>
                                    Who is Arda Gürer?
                                </div>
                                <div className='text-lg font-medium text-lighter-dark-moss mb-[2rem]'>
                                    AI Engineer and Researcher
                                </div>
                                <div>{intro}</div>
                            </div>

                            <Section id='experience' title='Work Experience'>
                                {experience.map((entry) => <Entry key={entry.name} {...entry} />)}
                            </Section>

                            <Section id='research' title='Research'>
                                {research.map((entry) => <Entry key={entry.name} {...entry} />)}
                            </Section>

                            <Section id='projects' title='Projects'>
                                {projects.map((entry) => <Entry key={entry.name} {...entry} />)}
                            </Section>

                            <Section id='education' title='Education'>
                                {education.map((entry) => <Entry key={entry.name} {...entry} />)}
                            </Section>
                        </Content>
                    </ContentGrid>
                    <div className='border border-black self-stretch my-12 xl:my-0'>

                    </div>
                    <Sidebar>
                        <SidebarIntroBox>
                            <SidebarIntroHeader title={'Personal Information'} />
                            <SidebarIntroElement name={'Date Of Birth'} value={'July 12th, 1997'} />
                            <SidebarIntroElement name={'Nationality'} value={'Turkish'} />
                            <SidebarIntroElement name={'Location'} value={'London, UK'} />
                            <SidebarIntroElement name={'Email'} value={<a className={linkClasses} href='mailto:ardagurerr97@gmail.com'>ardagurerr97@gmail.com</a>} />
                            <SidebarIntroElement name={'LinkedIn'} value={<a className={linkClasses} href='https://www.linkedin.com/in/arda-gurer-8a2236131' target='_blank' rel='noopener noreferrer'>arda-gurer</a>} />
                            <SidebarIntroElement name={'GitHub'} value={<a className={linkClasses} href='https://github.com/ardagurer11' target='_blank' rel='noopener noreferrer'>ardagurer11</a>} />
                            <SidebarIntroElement name={'Sex'} value={'Male'} />
                        </SidebarIntroBox>
                        <SidebarContentBox>
                            <div className='font-bold text-2xl mb-2'>
                                Skills
                            </div>
                            {skills.map(({ group, items }) => (
                                <div key={group} className='pb-4 last:pb-0'>
                                    <div className='font-semibold mb-2'>{group}</div>
                                    <div className='flex flex-wrap gap-2'>
                                        {items.map((item) => <SidebarTag key={item} name={item} />)}
                                    </div>
                                </div>
                            ))}
                        </SidebarContentBox>
                        <SidebarContentBox>
                            <div className='font-bold text-2xl mb-2'>
                                Languages
                            </div>
                            <SidebarIntroElement name={'English'} value={'Fluent'} />
                            <SidebarIntroElement name={'Turkish'} value={'Native'} />
                            <SidebarIntroElement name={'French'} value={'Intermediate'} />
                        </SidebarContentBox>
                        <SidebarContentBox>
                            <div className='font-bold text-2xl mb-2'>
                                Awards
                            </div>
                            <ul className='list-disc pl-5 space-y-2'>
                                {awards.map((award) => <li key={award}>{award}</li>)}
                            </ul>
                        </SidebarContentBox>
                    </Sidebar>
                </InitialGrid>
                <Footer />
            </div>
        </main>
    );
}

export default About;
