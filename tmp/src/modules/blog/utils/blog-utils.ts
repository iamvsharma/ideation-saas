export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')     // Replace spaces with -
    .replace(/[^\w-]+/g, '')   // Remove all non-word chars
    .replace(/--+/g, '-')      // Replace multiple - with single -
    .replace(/^-+/, '')        // Trim - from start of text
    .replace(/-+$/, '');       // Trim - from end of text
}

export function generateExcerpt(content: string, length = 160): string {
  const stripped = content.replace(/<[^>]*>?/gm, ''); // Simple HTML strip
  return stripped.length > length 
    ? stripped.substring(0, length).trim() + '...' 
    : stripped;
}
