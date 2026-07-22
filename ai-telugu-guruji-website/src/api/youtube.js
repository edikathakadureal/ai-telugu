export default async function handler(req, res) {
  const channelId = "UCk4kGN8cLFcKAHYkr6W3uHw";

  const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;

  try {
    const response = await fetch(rssUrl);

    const xml = await response.text();

    res.setHeader("Content-Type", "application/xml");
    res.status(200).send(xml);
  } catch (error) {
    res.status(500).json({
      error: "Unable to fetch YouTube feed",
    });
  }
}