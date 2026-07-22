export async function getYouTubeFeed() {
  const response = await fetch('/api/youtube');

  return response.text();
}
