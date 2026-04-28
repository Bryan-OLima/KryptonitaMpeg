const RAWG_API_KEY = import.meta.env.VITE_RAWG_API_KEY as string;
const BASE_URL = 'https://api.rawg.io/api';

export interface GameSearchResult {
  id: number;
  name: string;
  background_image: string;
  rating: number;
  released: string;
}

/**
 * Searches for a game on RAWG and returns the first result's image and name.
 */
export async function searchGameData(title: string): Promise<GameSearchResult | null> {
  if (!title || title.length < 3) return null;
  if (!RAWG_API_KEY) {
    console.error('RAWG_API_KEY is missing in environment variables.');
    return null;
  }

  try {
    const response = await fetch(
      `${BASE_URL}/games?key=${RAWG_API_KEY}&search=${encodeURIComponent(title)}&page_size=1`
    );

    if (!response.ok) {
      throw new Error(`RAWG API error: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.results && data.results.length > 0) {
      return data.results[0] as GameSearchResult;
    }

    return null;
  } catch (error) {
    console.error('Error fetching game data from RAWG:', error);
    return null;
  }
}

/**
 * Searches for a book on Google Books and returns the thumbnail.
 */
export async function searchBookData(title: string): Promise<{ name: string; thumbnail: string } | null> {
  if (!title || title.length < 3) return null;

  try {
    const response = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=intitle:${encodeURIComponent(title)}&maxResults=1`
    );

    if (!response.ok) {
      throw new Error(`Google Books API error: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.items && data.items.length > 0) {
      const info = data.items[0].volumeInfo;
      const thumbnail = info.imageLinks?.thumbnail || info.imageLinks?.smallThumbnail;
      
      if (thumbnail) {
        // Upgrade http to https if needed
        return {
          name: info.title,
          thumbnail: thumbnail.replace('http://', 'https://'),
        };
      }
    }

    return null;
  } catch (error) {
    console.error('Error fetching book data from Google Books:', error);
    return null;
  }
}
