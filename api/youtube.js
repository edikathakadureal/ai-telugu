export default async function handler(req, res) {
  const channelId = 'UCk4kGN8cLFcKAHYkr6W3uHw';

  try {
    const response = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`
    );

    if (!response.ok) {
      return res.status(500).json({ error: 'Failed to fetch RSS feed' });
    }

    const xml = await response.text();

    res.setHeader('Content-Type', 'application/xml');
    res.status(200).send(xml);
  } catch (err) {
    res.status(500).json({
      error: 'Server Error',
    });
  }
}
