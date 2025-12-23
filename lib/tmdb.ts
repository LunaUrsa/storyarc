import { TMDB } from 'tmdb-ts';

// Get your token from env
const accessToken = process.env.TMDB_TOKEN;

if (!accessToken) {
  throw new Error('TMDB_TOKEN missing');
}

// Initialize the client
const tmdbClient = new TMDB(accessToken);

/**
 * Search for a person by name
 */
export async function searchPerson(query: string) {
  // The library handles the URL construction and the API key injection
  return await tmdbClient.search.people({ query });
}

/**
 * Get combined movie and TV credits for a person
 */
export async function getPersonCredits(personId: number) {
  return await tmdbClient.people.combinedCredits(personId);
}
