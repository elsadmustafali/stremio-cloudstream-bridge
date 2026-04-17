const catalog = require('./sampleCatalog');

function normalize(text) {
  return (text || '').toString().trim().toLowerCase();
}

async function listCatalog(type, search) {
  const filtered = catalog
    .filter((item) => item.type === type)
    .filter((item) => {
      if (!search) return true;
      return normalize(item.name).includes(normalize(search));
    });

  return filtered.map((item) => ({
    id: item.id,
    type: item.type,
    name: item.name,
    poster: item.poster,
    posterShape: 'poster',
    genres: item.genres,
    videos: item.videos
  }));
}

async function getStreams(type, id) {
  const item = catalog.find((entry) => entry.type === type && (entry.id === id || (entry.videos || []).some((video) => video.id === id)));
  if (!item) return [];

  if (type === 'series') {
    const video = (item.videos || []).find((entry) => entry.id === id);
    if (!video) return [];
    return video.streams || [];
  }

  return item.streams || [];
}

module.exports = { listCatalog, getStreams };

/*
How to turn this template into a real CloudStream -> Stremio bridge:
1) Replace sampleCatalog.js with logic that reads your source website(s).
2) Map movies/series to IMDb IDs when possible. Stremio works best with tt-prefixed IDs.
3) For series, return episode video IDs like tt1234567:1:1.
4) In getStreams(), return Stremio Stream objects such as:
   { title: '1080p', url: 'https://example.com/video.m3u8' }
   or { title: 'Torrent', infoHash: '...', fileIdx: 0 }
5) If your CloudStream provider needs scraping, implement site-specific search/load/link extraction here.
*/
