// Loads the public GitHub repos shown on the Projects page and the project detail pages.
// Called from getStaticProps/getStaticPaths, so it runs at build time and the static export ships with the data.
// Server-only (uses fs): import it only from getStaticProps/getStaticPaths, never from component code.

import fs from 'fs';
import path from 'path';
import { createHash } from 'crypto';

const GITHUB_USER = 'ardagurer11';

// Add this topic to repos on GitHub to choose which ones appear. If no repo has it, all repos are shown.
const PORTFOLIO_TOPIC = 'portfolio';

// Always listed first, in this order (Projects page and home page), followed by the rest by most recent push
const FEATURED_REPOS = ['renaissance-diffusion', 'mars-surface-gan'];

// Used for repos whose README has no image
const FALLBACK_IMAGES = ['/retro-1.png', '/retro-2.png', '/retro-3.png', '/retro-4.png', '/retro-5.png', '/retro-6.png'];

// Without a token GitHub allows 60 API requests an hour. `next dev` runs getStaticProps on every request and
// `next build` renders pages in several worker processes, so API responses are cached on disk (shared by all
// processes) for a few minutes. If GitHub refuses a request, the last cached copy is used instead.
const CACHE_MS = 10 * 60 * 1000;
// App-router pages (the home page) also go through Next's fetch cache, which otherwise keeps responses forever
const NEXT_FETCH_OPTIONS = { next: { revalidate: CACHE_MS / 1000 } };
const CACHE_DIR = path.join(process.cwd(), '.next', 'cache', 'github');

const cacheFile = (key) => path.join(CACHE_DIR, `${createHash('sha1').update(key).digest('hex')}.json`);

function readCache(key) {
    try {
        return JSON.parse(fs.readFileSync(cacheFile(key), 'utf8'));
    } catch {
        return null;
    }
}

function writeCache(key, data) {
    try {
        fs.mkdirSync(CACHE_DIR, { recursive: true });
        fs.writeFileSync(cacheFile(key), JSON.stringify({ time: Date.now(), data }));
    } catch {
        // Caching is best effort
    }
}

async function fetchApi(apiPath, accept = 'application/vnd.github+json') {
    const key = `${accept} ${apiPath}`;
    const cached = readCache(key);
    if (cached && Date.now() - cached.time < CACHE_MS) return cached.data;

    try {
        const res = await fetch(`https://api.github.com${apiPath}`, {
            ...NEXT_FETCH_OPTIONS,
            headers: {
                Accept: accept,
                'User-Agent': 'portfolio-site',
                // Optional: a token raises GitHub's limit from 60 to 5,000 API requests an hour
                ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }),
            },
        });
        if (!res.ok) {
            throw new Error(`GitHub API responded ${res.status} for ${apiPath}: ${(await res.text()).slice(0, 200)}`);
        }
        const data = accept.includes('html') ? await res.text() : await res.json();
        writeCache(key, data);
        return data;
    } catch (error) {
        if (cached) {
            console.warn(`${error.message}\nUsing GitHub data cached ${Math.round((Date.now() - cached.time) / 60000)} min ago.`);
            return cached.data;
        }
        throw error;
    }
}

const rawUrl = (repo, filePath) =>
    `https://raw.githubusercontent.com/${repo.full_name}/${repo.default_branch}/${filePath.replace(/^\.?\//, '')}`;

const isRelative = (url) => !/^([a-z]+:|\/\/|#|\/)/i.test(url);

// raw.githubusercontent.com does not count against the API rate limit
async function fetchReadme(repo) {
    for (const name of ['README.md', 'readme.md', 'Readme.md']) {
        const res = await fetch(rawUrl(repo, name), NEXT_FETCH_OPTIONS);
        if (res.ok) return res.text();
    }
    return '';
}

const stripInlineMarkdown = (text) => text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')     // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')  // links -> their text
    .replace(/<[^>]+>/g, '')                   // inline HTML tags
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/__(.+?)__/g, '$1')
    .replace(/\*(.+?)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();

// Pull a title (first H1), a summary (first plain paragraph) and a preview image (first non-badge image)
function parseReadme(markdown, repo) {
    const text = markdown.replace(/```[\s\S]*?```/g, '').replace(/<!--[\s\S]*?-->/g, '');

    const title = text.match(/^#\s+(.+)$/m)?.[1].trim();

    const summary = text
        .replace(/^#{1,6}\s.*$/gm, '')
        .split(/\n\s*\n/)
        .map((block) => block.trim())
        .filter((block) => block && !/^(<|!\[|\[!\[|\||>|[-*+]\s|\d+\.\s)/.test(block))
        .map(stripInlineMarkdown)
        .find((block) => block.length > 30);

    const images = [...text.matchAll(/!\[[^\]]*\]\(([^)\s]+)[^)]*\)|<img[^>]+src=["']([^"']+)["']/g)]
        .map((match) => match[1] || match[2])
        .filter((url) => !/shields\.io|badge|\.svg(\?|$)/i.test(url));
    // Prefer a still image; README GIFs are often several megabytes
    const image = images.find((url) => !/\.gif(\?|$)/i.test(url)) || images[0];

    return {
        title,
        summary,
        image: image && (isRelative(image) ? rawUrl(repo, image) : image),
    };
}

// Public repos to show: featured repos first, then the rest by most recent push
export async function getGithubRepos() {
    const repos = (await fetchApi(`/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`))
        .filter((repo) => !repo.fork && !repo.archived);
    const tagged = repos.filter((repo) => repo.topics?.includes(PORTFOLIO_TOPIC));
    const shown = tagged.length ? tagged : repos;

    const rank = (repo) => {
        const index = FEATURED_REPOS.indexOf(repo.name);
        return index === -1 ? FEATURED_REPOS.length : index;
    };
    // sort is stable, so non-featured repos keep their most-recent-first order
    return [...shown].sort((a, b) => rank(a) - rank(b));
}

// Card data for the Projects page (all repos) and the home page (limit: 2)
export async function getGithubProjects({ limit } = {}) {
    const repos = (await getGithubRepos()).slice(0, limit);
    return Promise.all(repos.map(async (repo, index) => {
        const readme = parseReadme(await fetchReadme(repo).catch(() => ''), repo);
        return {
            name: repo.name,
            title: readme.title || repo.name,
            description: repo.description || readme.summary || '',
            image: readme.image || FALLBACK_IMAGES[index % FALLBACK_IMAGES.length],
            language: repo.language,
            url: repo.html_url,
        };
    }));
}

// Full README for a project's detail page, rendered to HTML by GitHub (sanitized, same output as github.com)
export async function getGithubProject(name) {
    const repo = (await getGithubRepos()).find((r) => r.name === name);
    if (!repo) return null;

    let html = await fetchApi(`/repos/${repo.full_name}/readme`, 'application/vnd.github.html+json').catch(() => '');

    // Lift the README's first heading out so the page can show it as its title
    let title = repo.name;
    html = html.replace(/<div class="markdown-heading"[^>]*>\s*<h1[^>]*>([\s\S]*?)<\/h1>[\s\S]*?<\/div>/, (_, heading) => {
        title = heading.replace(/<[^>]+>/g, '').trim() || title;
        return '';
    });

    // Point relative image and link paths at the repo instead of this site
    html = html
        // GitHub prefixes heading ids with "user-content-"; drop it so in-page links like #results work
        .replace(/\sid="user-content-/g, ' id="')
        .replace(/(<img[^>]*?\ssrc=")([^"]+)"/g, (m, start, src) => isRelative(src) ? `${start}${rawUrl(repo, src)}"` : m)
        .replace(/(<a[^>]*?\shref=")([^"]+)"/g, (m, start, href) =>
            isRelative(href) ? `${start}${repo.html_url}/blob/${repo.default_branch}/${href.replace(/^\.?\//, '')}"` : m);

    return {
        name: repo.name,
        title,
        description: repo.description,
        language: repo.language,
        url: repo.html_url,
        homepage: repo.homepage || null,
        html,
    };
}

export const githubProfileUrl = `https://github.com/${GITHUB_USER}`;
