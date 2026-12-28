export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dolphinbench.pollenapp.ai';
export const siteName = 'DolphinBench';
export const tagline = 'Mapping the Pareto frontier of agent memory';
export const siteDescription =
  'Community leaderboard and submission instance of DolphinBench (hosted by Pollen) — evaluating long-term agent memory ' +
  'across 600 tool-using tasks and 3 simulated users with ~500k tokens of history each.';

export const repositoryUrl = 'https://github.com/wayne-o/dolphinbench';
export const repositoryName = 'wayne-o/dolphinbench';
export const upstreamRepositoryUrl = 'https://github.com/mem0ai/dolphinbench';
export const sourceBranch = 'main';
export const evaluationUrl = `${repositoryUrl}/blob/${sourceBranch}/docs/CANONICAL_EVALUATION.md`;
export const methodologyUrl = `${repositoryUrl}/blob/${sourceBranch}/docs/methodology.md`;

export const pollenUrl = 'https://pollenapp.ai';
export const mem0Url = 'https://mem0.ai';
export const paperUrl = 'https://arxiv.org/abs/2609.24971';
export const discordUrl = 'https://mem0.dev/DiD';
export const contactEmail = 'wayne@pollenapp.ai';

// Optional Google Analytics 4 measurement ID (unset by default so upstream telemetry is disabled).
export const googleAnalyticsId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '';
