const CACHE = globalThis.__githubStatsCache || (globalThis.__githubStatsCache = new Map());

const json = (body, status = 200) => ({ statusCode: status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 's-maxage=3600, stale-while-revalidate=86400' }, body: JSON.stringify(body) });

async function github(path, token, options = {}) {
  const response = await fetch(`https://api.github.com${path}`, { ...options, headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}`, 'X-GitHub-Api-Version': '2022-11-28' } });
  if (!response.ok) throw new Error(`GitHub API ${response.status}`);
  return response.json();
}

async function githubGraphql(query, variables, token) {
  const response = await fetch('https://api.github.com/graphql', { method: 'POST', headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}`, 'X-GitHub-Api-Version': '2022-11-28', 'Content-Type': 'application/json' }, body: JSON.stringify({ query, variables }) });
  const body = await response.json();
  if (!response.ok || body.errors) throw new Error('GitHub GraphQL request failed');
  return body.data;
}

async function allRepos(username, token) {
  const repos = [];
  for (let page = 1; page <= 10; page += 1) {
    const batch = await github(`/user/repos?visibility=all&affiliation=owner,collaborator,organization_member&per_page=100&page=${page}`, token);
    repos.push(...batch);
    if (batch.length < 100) break;
  }
  return repos.filter((repo) => repo.owner?.login?.toLowerCase() === username.toLowerCase() || repo.permissions?.pull);
}

function streaks(days) {
  let current = 0; let longest = 0; let run = 0;
  for (let i = days.length - 1; i >= 0; i -= 1) { if (days[i] > 0) current += 1; else break; }
  for (const day of days) { run = day > 0 ? run + 1 : 0; longest = Math.max(longest, run); }
  return { current, longest };
}

export default async function handler(req, res) {
  const username = process.env.GITHUB_USERNAME || 'mohmmedlahlali20';
  const token = process.env.GITHUB_TOKEN;
  const ttl = Number(process.env.GITHUB_CACHE_TTL || 3600) * 1000;
  const cached = CACHE.get(username);
  if (cached && Date.now() - cached.time < ttl) return res.status(200).json(cached.value);
  if (!token) return res.status(503).json({ error: 'GitHub statistics are not configured.' });
  try {
    const from = new Date(); from.setUTCFullYear(from.getUTCFullYear() - 1);
    const to = new Date();
    const [profile, repos, contributionData] = await Promise.all([
      github(`/users/${encodeURIComponent(username)}`, token),
      allRepos(username, token),
      githubGraphql(`query($login:String!,$from:DateTime!,$to:DateTime!){user(login:$login){contributionsCollection(from:$from,to:$to){contributionCalendar{totalContributions weeks{contributionDays{contributionCount date}}}commitContributionsByRepository(maxRepositories:100){contributions(first:1){totalCount}}pullRequestContributions(first:1){totalCount}issueContributions(first:1){totalCount}}}}`, { login: username, from: from.toISOString(), to: to.toISOString() }, token),
    ]);
    const calendar = contributionData.user.contributionsCollection.contributionCalendar;
    const days = calendar.weeks.flatMap((week) => week.contributionDays);
    const languages = {};
    repos.forEach((repo) => { if (!repo.private) (repo.language ? languages[repo.language] = (languages[repo.language] || 0) + 1 : null); });
    const featured = repos.filter((repo) => !repo.private && !repo.fork).sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 4).map((repo) => ({ name: repo.name, description: repo.description, stars: repo.stargazers_count, language: repo.language }));
    const value = { generatedAt: new Date().toISOString(), scope: 'Accessible repositories; private names and metadata are omitted.', repos: { total: repos.length, public: repos.filter((repo) => !repo.private).length, private: repos.filter((repo) => repo.private).length }, contributions: { last12Months: calendar.totalContributions, commits: contributionData.user.contributionsCollection.commitContributionsByRepository.reduce((sum, item) => sum + item.contributions.totalCount, 0), pullRequests: contributionData.user.contributionsCollection.pullRequestContributions.totalCount, issues: contributionData.user.contributionsCollection.issueContributions.totalCount }, starsReceived: repos.filter((repo) => !repo.private).reduce((sum, repo) => sum + repo.stargazers_count, 0), streaks: streaks(days.map((day) => day.contributionCount)), languages, heatmap: days.map((day) => ({ date: day.date, count: day.contributionCount })), featured };
    CACHE.set(username, { time: Date.now(), value });
    return res.status(200).json(value);
  } catch (error) { if (cached) return res.status(200).json({ ...cached.value, stale: true }); return res.status(502).json({ error: 'GitHub statistics are temporarily unavailable.' }); }
}
