// Server component: rendered at build time (static export) so it can load the latest projects from GitHub.
// Interactive pieces (Header, IntroBox) mark themselves "use client".
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Carousel from "@/components/LandingPage/carousel";
import IntroBox from "@/components/LandingPage/introBox";
import ActionBox from "@/components/LandingPage/actionBox";
import QuoteBox from "@/components/LandingPage/quoteBox";
import ThreeGrid from "@/components/LandingPage/threeGrid";
import TwoGrid from "@/components/LandingPage/twoGrid";
import Image from "next/image";
import Link from "next/link";
import { getGithubProjects } from "@/lib/github";

async function getLatestProjects() {
  try {
    return await getGithubProjects({ limit: 2 });
  } catch (error) {
    // Fail the production build loudly; in development, show the page without the projects
    if (process.env.NODE_ENV === 'production') throw error;
    console.error(error);
    return [];
  }
}

export default async function Home() {
  const latestProjects = await getLatestProjects();

  const description = "I'm an AI engineer and researcher based in London, building AI systems that people actually use. I hold an MSc in Artificial Intelligence with Distinction from Queen Mary University of London and a BSc in Computer Science (Machine Intelligence) from Purdue University. For over two years at Ford Otosan, I designed, built and owned AI and data products that teams across the company relied on, including an LLM assistant that cut vehicle diagnosis time by a third and saved $350K. I work across the full stack, from data pipelines and model training to back-end services and user-facing interfaces.";

  return (
    <main className="flex min-h-screen flex-col bg-soft-beige">
      <div className="absolute top-0 left-0 w-full h-full opacity-15 z-0">
        <Image
          src={'/bg.png'}
          alt=""
          quality={100}
          fill // Changed to fill for covering the entire area

        />
      </div>
      <Header />
      <div className="m-[3rem]" />
      <TwoGrid>
        <IntroBox
          introSequence={[
            // Same substring at the start will only be typed out once, initially
            'Hello,',
            1500, // wait 1s before replacing "Mice" with "Hamsters"
            'Hello, my name is Arda Gürer.',
            1000
          ]}
          description={description}
        />
        <div className="flex flex-col items-center justify-center mx-6 sm:mx-[4rem] my-[4rem]">
          <Image
            src={'/retro-1.png'}
            width={512}
            height={512}
            alt="retro"
          className="max-w-full h-auto"
          />
        </div>
      </TwoGrid>

      <div className="flex flex-col items-center justify-center z-10">
        <Image
          src={'/separator-1.png'}
          width={650}
          height={50}
          alt="retro"
          className="max-w-full h-auto"
        />
      </div>

      <div className="my-[3rem]"></div>
      {/* Side by side from xl; stacked below that, where two columns would squeeze the project cards */}
      <div className="flex flex-col xl:flex-row z-10">
        {/* Shows left of Latest Projects on wide screens and above it on smaller ones;
            if this div is left empty it is hidden and Latest Projects is centered. */}
        <div className="flex-1 empty:hidden flex flex-col justify-center mx-6 sm:mx-[4rem] my-[4rem]">
          <div className="text-4xl mb-2 font-bold">
            Research
          </div>
          {/* Topic-level text for now; the detailed version is in private/research-full-version.md (git-ignored). */}
          <div className="text-lg font-semibold text-lighter-dark-moss mb-6">
            MSc research · Queen Mary University of London
          </div>
          <div className="font-medium text-lg leading-loose text-lighter-dark-moss tracking-normal sm:tracking-wider text-justify hyphens-auto max-w-[41rem]">
            My research focuses on real-time, identity-preserving portrait video generation from a single photo,
            combining 3D face models with video diffusion.
          </div>
          {/* Keep this generic (no venue, title or results) while the paper is under anonymous review */}
          <div className="mt-4 italic text-lighter-dark-moss tracking-wide text-justify hyphens-auto max-w-[41rem]">
            This work is currently under peer review, so I can&apos;t share more detail publicly yet.
            Please <a className="text-vibrant-teal hover:underline" href="mailto:ardagurerr97@gmail.com">get in touch</a> if you&apos;d like to know more.
          </div>
          <Link className="mt-6 font-semibold text-vibrant-teal hover:underline" href="/About#research">
            {"More about my research"}
          </Link>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center mx-6 sm:mx-[4rem] my-[4rem]">
          <div className="text-4xl mb-6 font-bold ">
            Latest Projects
          </div>
          {latestProjects.map((project) => (
            <ActionBox
              key={project.name}
              name={project.title}
              description={project.description}
              image={project.image}
              action={'Learn More'}
              refName={`/Projects/${project.name}`}
            />
          ))}
        </div>
      </div>

      {/* Sized like the first divider (650px, or the full width on small screens). That image has
          about 5% empty space at each side and this one almost none, so this one is drawn at 90.7%
          of that width to make the visible lines the same length. */}
      <div className="flex justify-center my-12">
        <div className="flex justify-center w-[650px] max-w-full">
          <Image
            src={'/separator-2.png'}
            width={740}
            height={40}
            alt="retro"
            className="w-[90.7%] h-auto"
          />
        </div>
      </div>

      <div className="my-6"></div>
      <ThreeGrid>
        <QuoteBox name={'Richard Feynman'} quote={'"What I cannot create, I do not understand."'} />
        <QuoteBox name={'Oscar Wilde'} quote={'"Give a man a mask and he\'ll tell you the truth."'} />
        <QuoteBox name={'Raymond Loewy'} quote={'"Design is too important to be left to designers."'} />
      </ThreeGrid>
      <div className="my-12"></div>
      <Footer />
    </main>
  );
}
