import { XMLParser } from "fast-xml-parser";

export default async function handler(req, res) {
  const channelId = "UCk4kGN8cLFcKAHYkr6W3uHw";

  try {
    const response = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`
    );

    if (!response.ok) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch YouTube RSS Feed",
      });
    }

    const xml = await response.text();

    const parser = new XMLParser({
      ignoreAttributes: false,
    });

    const feed = parser.parse(xml);

    const entries = Array.isArray(feed.feed.entry)
      ? feed.feed.entry
      : [feed.feed.entry];

    const videos = entries.slice(0, 6).map((video) => ({
      id: video["yt:videoId"],
      title: video.title,
      published: video.published,
      thumbnail: `https://i.ytimg.com/vi/${video["yt:videoId"]}/hqdefault.jpg`,
      url: `https://www.youtube.com/watch?v=${video["yt:videoId"]}`,
    }));

    return res.status(200).json({
      success: true,
      channelId,
      videos,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}