module.exports = [
  {
    id: 'tt1254207',
    type: 'movie',
    name: 'Big Buck Bunny',
    poster: 'https://image.tmdb.org/t/p/w600_and_h900_bestv2/uVEFQvFMMsg4e6yb03xOfVsDz4o.jpg',
    genres: ['Animation', 'Comedy', 'Short'],
    streams: [
      {
        title: 'Sample HTTP stream',
        url: 'http://distribution.bbb3d.renderfarming.net/video/mp4/bbb_sunflower_1080p_30fps_normal.mp4'
      }
    ]
  },
  {
    id: 'tt1748166',
    type: 'series',
    name: 'Pioneer One',
    poster: 'https://image.tmdb.org/t/p/w600_and_h900_bestv2/5WwLwR7Tt8G8Jfm6D9xC4W6L4d.jpg',
    genres: ['Drama', 'Sci-Fi'],
    videos: [
      {
        id: 'tt1748166:1:1',
        title: 'Earthfall',
        season: 1,
        episode: 1,
        released: '2010-06-16',
        streams: [
          {
            title: 'Sample torrent',
            infoHash: '07a9de9750158471c3302e4e95edb1107f980fa6'
          }
        ]
      }
    ]
  }
];
