export interface OpenLibraryDoc {
  key: string; // Unique ID (e.g., "/works/OL12345W")
  title: string;
  author_name?: string[];
  cover_i?: number; // Cover ID
  first_publish_year?: number;
  subject?: string[]; // Categories
  // Search results usually don't have full descriptions, we fetch them later
  description?: string | { value: string };
}

export interface OpenLibraryResponse {
  numFound: number;
  start: number;
  docs: OpenLibraryDoc[];
}

export interface BookDetails {
  description?: string | { value: string };
  title: string;
}
