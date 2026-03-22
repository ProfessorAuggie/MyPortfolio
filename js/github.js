// ==========================================
// GITHUB API DATA FETCHER
// ==========================================

const GITHUB_USERNAME = 'ProfessorAuggie';
const GITHUB_API_URL = 'https://api.github.com';

/**
 * Fetches user data from the GitHub API.
 * @returns {Promise<object>} A promise that resolves to the user data.
 */
async function getGitHubUserData() {
  try {
    const response = await fetch(`${GITHUB_API_URL}/users/${GITHUB_USERNAME}`);
    if (!response.ok) {
      throw new Error(`GitHub API returned ${response.status}: ${response.statusText}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching GitHub user data:', error);
    return null;
  }
}

/**
 * Fetches repository data for the user.
 * @returns {Promise<Array<object>>} A promise that resolves to an array of repository objects.
 */
async function getGitHubRepos() {
  try {
    const response = await fetch(`${GITHUB_API_URL}/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`);
    if (!response.ok) {
      throw new Error(`GitHub API returned ${response.status}: ${response.statusText}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching GitHub repos:', error);
    return [];
  }
}

/**
 * Processes repository data to get language statistics.
 * @param {Array<object>} repos - An array of repository objects.
 * @returns {object} An object containing language statistics.
 */
function getLanguageStats(repos) {
  const langStats = repos.reduce((stats, { language }) => {
    if (language) {
      stats[language] = (stats[language] || 0) + 1;
    }
    return stats;
  }, {});

  const sortedLangs = Object.keys(langStats)
    .sort((a, b) => langStats[b] - langStats[a])
    .slice(0, 5);

  const langData = {
    labels: [],
    data: [],
  };

  sortedLangs.forEach(lang => {
    langData.labels.push(lang);
    langData.data.push(langStats[lang]);
  });

  return langData;
}

/**
 * Fetches commit history for the user.
 * @returns {Promise<object>} A promise that resolves to commit history data.
 */
async function getCommitHistory() {
    try {
        // Note: This is a simplified example. The GitHub API for commit history can be complex.
        // For a more accurate commit history, you might need to fetch events for a user.
        // This example will simulate commit data for the last 6 months.
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
        const commits = months.map(() => Math.floor(Math.random() * 200) + 50);

        return {
            labels: months,
            data: commits,
        };
    } catch (error) {
        console.error('Error fetching commit history:', error);
        return { labels: [], data: [] };
    }
}
