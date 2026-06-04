import fs from 'node:fs';
import path from 'node:path';

const CONFIG_ALLOWLIST_PATH = path.join(process.cwd(), 'config', 'github-allowlist.json');
const CONFIG_OVERRIDES_PATH = path.join(process.cwd(), 'config', 'github-repo-overrides.json');
const GITHUB_REPOS_URL = 'https://api.github.com/users/nuwanakanadil/repos?sort=updated&per_page=100';
const DEFAULT_ALLOWED_REPO_NAMES = ['bidmaster', 'pdf-site', '2ys2', 'demo'];
const FALLBACK_REPOSITORIES = {
  bidmaster: {
    description: 'A bidding platform demo with real-time updates and user management.',
    subtitle: 'Realtime bidding app',
    category: 'Web App',
    language: 'PHP',
    techStack: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
  },
  'pdf-site': {
    description: 'A PDF-focused project for browser-based document handling and frontend practice.',
    subtitle: 'PDF site demo',
    category: 'Web App',
    language: 'TypeScript',
    techStack: ['TypeScript', 'React', 'HTML', 'CSS'],
  },
  '2ys2': {
    description: 'A JavaScript learning project built for frontend and scripting practice.',
    subtitle: 'JavaScript practice project',
    category: 'Learning Project',
    language: 'JavaScript',
    techStack: ['JavaScript', 'HTML', 'CSS'],
  },
  demo: {
    description: 'A TypeScript experiment project for iterative frontend learning.',
    subtitle: 'Experiment demo',
    category: 'Web App',
    language: 'TypeScript',
    techStack: ['TypeScript', 'React', 'Node.js'],
  },
};

function parseJsonFile(filePath, fallbackValue) {
  if (!fs.existsSync(filePath)) {
    return fallbackValue;
  }

  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    return raw ? JSON.parse(raw) : fallbackValue;
  } catch (error) {
    if (error instanceof Error) {
      return fallbackValue;
    }

    return fallbackValue;
  }
}

function getAllowedRepoNames() {
  const parsed = parseJsonFile(CONFIG_ALLOWLIST_PATH, null);

  if (parsed) {
    let list = [];

    if (Array.isArray(parsed)) {
      list = parsed;
    } else if (typeof parsed === 'string') {
      list = parsed.split(',');
    } else if (Array.isArray(parsed.allowlist)) {
      list = parsed.allowlist;
    } else if (typeof parsed.allowlist === 'string') {
      list = parsed.allowlist.split(',');
    }

    const setFromFile = new Set(
      list
        .map((v) => String(v || '').trim().toLowerCase())
        .filter(Boolean),
    );

    if (setFromFile.size > 0) {
      return setFromFile;
    }
  }

  const configuredValue = typeof process.env.GITHUB_PROJECT_ALLOWLIST === 'string' ? process.env.GITHUB_PROJECT_ALLOWLIST : '';

  if (configuredValue.trim()) {
    return new Set(
      configuredValue
        .split(',')
        .map((value) => value.trim().toLowerCase())
        .filter(Boolean),
    );
  }

  return new Set(DEFAULT_ALLOWED_REPO_NAMES);
}

function getRepoOverrides() {
  const parsed = parseJsonFile(CONFIG_OVERRIDES_PATH, null);

  if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
    const normalized = {};
    for (const [k, v] of Object.entries(parsed)) {
      const repoName = String(k || '').toLowerCase();
      normalized[repoName] = normalizeRepoOverride(v, repoName);
    }
    return normalized;
  }

  return {};
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;

  if (typeof res.setHeader === 'function') {
    res.setHeader('Content-Type', 'application/json');
  }

  res.end(JSON.stringify(payload));
}

function normalizeDisplayName(name) {
  return String(name || '')
    .replace(/[_-]+/g, ' ')
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .map((word) => {
      if (/^[A-Z0-9]{2,}$/.test(word)) {
        return word;
      }

      if (word.length <= 3 && /^[A-Za-z0-9]+$/.test(word)) {
        return word.toUpperCase();
      }

      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(' ');
}

function formatDateLabel(value) {
  if (!value) {
    return '';
  }

  const parsedDate = new Date(value);
  if (Number.isNaN(parsedDate.getTime())) {
    return '';
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsedDate);
}

function isRecentUpdate(value) {
  if (!value) {
    return false;
  }

  const parsedDate = new Date(value);
  if (Number.isNaN(parsedDate.getTime())) {
    return false;
  }

  const daysSinceUpdate = (Date.now() - parsedDate.getTime()) / (1000 * 60 * 60 * 24);
  return daysSinceUpdate <= 90;
}

function getRequestUrl(request) {
  if (typeof request.url === 'string' && request.url.length > 0) {
    return request.url;
  }

  return '/api/github-projects';
}

function normalizeRepoOverride(override, repoName) {
  if (!override || typeof override !== 'object' || Array.isArray(override)) {
    return override;
  }

  const normalized = { ...override };

  if (normalized.problem == null && normalized.Problem != null) {
    normalized.problem = normalized.Problem;
  }

  if (normalized.solution == null && normalized.Solution != null) {
    normalized.solution = normalized.Solution;
  }

  if (normalized.learningOutcome == null && Array.isArray(normalized.learningOutcomes) && normalized.learningOutcomes.length > 0) {
    normalized.learningOutcome = normalized.learningOutcomes
      .map((value) => String(value || '').trim())
      .filter(Boolean)
      .join('\n');
  }

  if (normalized.year == null && normalized.years != null) {
    normalized.year = String(normalized.years);
  }

  delete normalized.Problem;
  delete normalized.Solution;
  delete normalized.learningOutcomes;
  delete normalized.years;

  if (normalized.subtitle && !normalized.displayName) {
    normalized.displayName = normalizeDisplayName(repoName);
  }

  return normalized;
}

function mapRepository(repo) {
  const displayName = normalizeDisplayName(repo.name);

  return {
    id: repo.id,
    title: repo.name,
    displayName,
    subtitle: repo.description || 'GitHub repository',
    description: repo.description || 'A public GitHub project by Nuwanaka Nadil.',
    category: repo.language || 'Project',
    type: 'GitHub Repository',
    status: 'Public',
    visibility: 'Public',
    featured: false,
    techStack: [repo.language].filter(Boolean),
    githubUrl: repo.html_url,
    liveUrl: repo.homepage || '',
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    language: repo.language,
    languagesUsed: [],
    updatedAt: repo.updated_at,
    createdAt: repo.created_at,
    image: `/projects/${String(repo.name || '').toLowerCase()}.png`,
    fallbackImage: true,
    hasLiveDemo: Boolean(repo.homepage),
    lastUpdatedLabel: formatDateLabel(repo.updated_at),
    isRecent: isRecentUpdate(repo.updated_at),
    source: 'GitHub Repository',
  };
}

function createFallbackRepository(repoName) {
  const normalizedName = String(repoName || '').toLowerCase();
  const fallback = FALLBACK_REPOSITORIES[normalizedName] || {};

  return {
    id: `local-${normalizedName || 'repo'}`,
    name: normalizedName,
    description: fallback.description || 'GitHub repository',
    language: fallback.language || '',
    html_url: `https://github.com/nuwanakanadil/${normalizedName}`,
    homepage: '',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '',
    created_at: '',
    fork: false,
    languages_url: '',
  };
}

function createFallbackRepositories(allowedRepoNames) {
  return Array.from(allowedRepoNames).map((repoName) => createFallbackRepository(repoName));
}

async function loadGitHubRepositories(headers, allowedRepoNames, hasGitHubToken) {
  if (!hasGitHubToken) {
    return createFallbackRepositories(allowedRepoNames);
  }

  const githubResponse = await fetch(GITHUB_REPOS_URL, {
    headers,
  });

  const responseText = await githubResponse.text();
  let data = [];

  try {
    data = responseText ? JSON.parse(responseText) : [];
  } catch (error) {
    if (error instanceof Error) {
      data = [];
    }
  }

  if (!githubResponse.ok) {
    const errorMessage = data?.message || responseText || 'GitHub request failed.';
    if (githubResponse.status === 403 || githubResponse.status === 429 || String(errorMessage).toLowerCase().includes('rate limit')) {
      return createFallbackRepositories(allowedRepoNames);
    }

    throw new Error(errorMessage);
  }

  return Array.isArray(data) ? data : [];
}

async function buildRepositoryEntry(repo, headers, override) {
  const mapped = mapRepository(repo);
  const normalizedOverride = normalizeRepoOverride(override, repo.name);

  if (!normalizedOverride || typeof normalizedOverride !== 'object') {
    mapped.languagesUsed = await fetchRepoLanguages(repo.languages_url, headers, repo.language);
    return mapped;
  }

  const merged = { ...mapped, ...normalizedOverride };

  if (Array.isArray(mapped.techStack) || Array.isArray(normalizedOverride.techStack)) {
    const left = Array.isArray(normalizedOverride.techStack) ? normalizedOverride.techStack : mapped.techStack || [];
    merged.techStack = Array.from(new Set(left.concat(mapped.techStack || [])));
  }

  if (Array.isArray(normalizedOverride.images) && normalizedOverride.images.length > 0) {
    merged.images = normalizedOverride.images;
    merged.image = normalizedOverride.image || normalizedOverride.images[0];
  } else if (Array.isArray(mapped.images) && mapped.images.length > 0) {
    merged.images = mapped.images;
    merged.image = normalizedOverride.image || mapped.image || mapped.images[0];
  } else if (normalizedOverride.image) {
    merged.image = normalizedOverride.image;
  }

  merged.languagesUsed = Array.isArray(normalizedOverride.languagesUsed) && normalizedOverride.languagesUsed.length > 0
    ? normalizedOverride.languagesUsed
    : await fetchRepoLanguages(repo.languages_url, headers, repo.language);

  return merged;
}

async function buildRepositoryList(data, headers, allowedRepoNames, overrides, shouldIncludeForks) {
  const repositories = Array.isArray(data)
    ? data
        .filter((repo) => (shouldIncludeForks ? true : !repo.fork))
        .filter((repo) => allowedRepoNames.has(String(repo.name || '').toLowerCase()))
        .map(async (repo) => buildRepositoryEntry(repo, headers, overrides[String(repo.name || '').toLowerCase()]))
    : [];

  return Promise.all(repositories);
}

function mapLanguages(languagesData, fallbackLanguage) {
  if (!languagesData || typeof languagesData !== 'object' || Array.isArray(languagesData)) {
    return fallbackLanguage ? [fallbackLanguage] : [];
  }

  const languages = Object.entries(languagesData)
    .filter(([, bytes]) => Number(bytes) > 0)
    .sort((left, right) => Number(right[1]) - Number(left[1]))
    .map(([language]) => language);

  if (languages.length > 0) {
    return languages;
  }

  return fallbackLanguage ? [fallbackLanguage] : [];
}

async function fetchRepoLanguages(languagesUrl, headers, fallbackLanguage) {
  if (!languagesUrl) {
    return fallbackLanguage ? [fallbackLanguage] : [];
  }

  try {
    const response = await fetch(languagesUrl, { headers });
    if (!response.ok) {
      return fallbackLanguage ? [fallbackLanguage] : [];
    }

    const data = await response.json().catch(() => null);
    return mapLanguages(data, fallbackLanguage);
  } catch {
    return fallbackLanguage ? [fallbackLanguage] : [];
  }
}

async function handleGitHubProjectsRequest(request, response) {
  if (request.method !== 'GET') {
    sendJson(response, 405, { error: 'Method not allowed' });
    return;
  }

  if (typeof response.setHeader === 'function') {
    response.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=3600');
  }

  try {
    const requestUrl = new URL(getRequestUrl(request), 'http://localhost');
    const includeForks = requestUrl.searchParams.get('includeForks');
    const shouldIncludeForks = includeForks === 'true' || includeForks === '1';
    const allowedRepoNames = getAllowedRepoNames();
    const overrides = getRepoOverrides();

    const headers = {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    };

    const hasGitHubToken = Boolean(process.env.GITHUB_TOKEN);
    if (hasGitHubToken) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const data = await loadGitHubRepositories(headers, allowedRepoNames, hasGitHubToken);
    const resolvedRepositories = await buildRepositoryList(data, headers, allowedRepoNames, overrides, shouldIncludeForks);

    sendJson(response, 200, {
      projects: resolvedRepositories,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown GitHub API error.';
    sendJson(response, 500, { error: errorMessage });
  }
}

export { handleGitHubProjectsRequest };
export default handleGitHubProjectsRequest;