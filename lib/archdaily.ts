/**
 * ArchDaily URL utilities and caching helpers
 */

/**
 * Extract project ID from ArchDaily URL
 */
export function extractProjectId(url: string): string | null {
  const match = url.match(/archdaily\.com\/(\d+)\//);
  return match ? match[1] : null;
}

/**
 * Build ArchDaily URL from project ID
 */
export function buildArchdailyUrl(projectId: string): string {
  // We'll fetch with just the ID and let ArchDaily redirect
  return `https://www.archdaily.com/${projectId}`;
}

/**
 * Generate a clean slug from project title
 */
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/**
 * Fetch and parse ArchDaily project
 */
export async function fetchArchdailyProject(projectId: string) {
  const url = buildArchdailyUrl(projectId);

  const response = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    },
    next: {
      revalidate: 3600 * 24 * 7, // Cache for 7 days
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch project: ${response.statusText}`);
  }

  return await response.text();
}
