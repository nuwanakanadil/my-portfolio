import fs from 'node:fs';
import path from 'node:path';

const ALLOWLIST = ['pdf-site', 'demo', 'bidmaster', 'my-portfolio'];
const OUT_PATH = path.join(process.cwd(), 'src', 'data', 'github.json');

async function sync() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'nuwanakanadil-portfolio-v2',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch('https://api.github.com/users/nuwanakanadil/repos?sort=updated&per_page=100', { headers });
    if (!res.ok) {
      console.warn(`GitHub sync skipped (HTTP ${res.status}); preserving cached src/data/github.json.`);
      return;
    }
    const repos = await res.json();
    const curated = repos
      .filter((r) => !r.private && ALLOWLIST.includes(String(r.name).toLowerCase()))
      .map((r) => ({
        name: r.name,
        displayName: r.name,
        description: r.description || 'Public repository by Nuwanaka Nadil.',
        language: r.language || 'Code',
        url: r.html_url,
        homepage: r.homepage || '',
        stars: r.stargazers_count || 0,
        updatedAt: String(r.pushed_at || r.updated_at || '').slice(0, 10),
      }));

    if (curated.length > 0) {
      fs.writeFileSync(
        OUT_PATH,
        JSON.stringify(
          {
            username: 'nuwanakanadil',
            profileUrl: 'https://github.com/nuwanakanadil',
            lastSyncedAt: new Date().toISOString(),
            source: 'github-api',
            repositories: curated,
          },
          null,
          2,
        ) + '\n',
        'utf8',
      );
      console.log(`Synced ${curated.length} public repositories to src/data/github.json.`);
    }
  } catch (err) {
    console.warn('GitHub sync unavailable; keeping existing cached src/data/github.json.', err instanceof Error ? err.message : '');
  }
}

sync();
