// ==========================================
// GITHUB API DATA FETCHER
// ==========================================

const GITHUB_USERNAME = "ProfessorAuggie";
const GITHUB_API_URL = "https://api.github.com";

import { GITHUB_USERNAME, GITHUB_API_URL } from '../data/data.js';

/**
 * Fetches user data from the GitHub API.
 * @returns {Promise<object>} A promise that resolves to the user data.
 */
export async function getGitHubUserData() {
  try {
    const response = await fetch(`${GITHUB_API_URL}/users/${GITHUB_USERNAME}`);
    if (!response.ok) {
      throw new Error(
        `GitHub API returned ${response.status}: ${response.statusText}`
      );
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
export async function getGitHubRepos() {
  try {
    const response = await fetch(
      `${GITHUB_API_URL}/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`
    );
    if (!response.ok) {
      throw new Error(
        `GitHub API returned ${response.status}: ${response.statusText}`
      );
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
 * @returns {Promise<object>} An object containing language statistics.
 */
export async function getRepoLanguages(repos) {
  let languageStats = {};

  for (const repo of repos) {
    if (repo.languages_url) {
      try {
        const response = await fetch(repo.languages_url);
        if (response.ok) {
          const languages = await response.json();
          for (const lang in languages) {
            languageStats[lang] = (languageStats[lang] || 0) + languages[lang];
          }
        }
      } catch (error) {
        console.error(`Could not fetch languages for ${repo.name}:`, error);
      }
    }
  }
  return languageStats;
}

/**
 * Fetches commit history for the user's repos.
 * @param {Array<object>} repos - An array of repository objects.
 * @returns {Promise<Array<object>>} A promise that resolves to commit history data.
 */
export async function getRepoCommits(repos) {
  const commitData = {};
  const ninetyDaysAgo = new Date();
  ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

  for (const repo of repos) {
    const url = `${GITHUB_API_URL}/repos/${GITHUB_USERNAME}/${repo.name}/commits?since=${ninetyDaysAgo.toISOString()}`;
    try {
      const response = await fetch(url);
      if (response.ok) {
        const commits = await response.json();
        commits.forEach((commit) => {
          const commitDate = new Date(commit.commit.author.date)
            .toISOString()
            .split('T')[0];
          commitData[commitDate] = (commitData[commitDate] || 0) + 1;
        });
      }
    } catch (error) {
      console.error(`Could not fetch commits for ${repo.name}:`, error);
    }
  }

  // Format for Chart.js
  const formattedData = Object.keys(commitData)
    .sort()
    .map((date) => ({
      date: date,
      count: commitData[date],
    }));

  return formattedData;
}
