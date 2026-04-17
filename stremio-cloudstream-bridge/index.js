const express = require('express');
const { listCatalog, getStreams } = require('./src/cloudstreamAdapter');

const app = express();
const PORT = process.env.PORT || 10000; 

const manifest = {
  id: 'org.local.cloudstream.bridge',
  version: '0.1.0',
  name: 'CloudStream Bridge Template',
  description: 'Stremio addon template that can be adapted to expose CloudStream-style sources in Stremio.',
  resources: ['catalog', 'stream'],
  types: ['movie', 'series'],
  catalogs: [
    { type: 'movie', id: 'cloudstream-movies', name: 'CloudStream Movies' },
    { type: 'series', id: 'cloudstream-series', name: 'CloudStream Series' }
  ],
  idPrefixes: ['tt']
};

function respond(res, data) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', '*');
  res.setHeader('Content-Type', 'application/json');
  res.send(data);
}

app.get('/manifest.json', (req, res) => respond(res, manifest));

app.get('/catalog/:type/:id/:extra?.json', async (req, res) => {
  try {
    const { type, id } = req.params;
    if (!manifest.types.includes(type)) return respond(res, { metas: [] });
    if (!manifest.catalogs.find((c) => c.type === type && c.id === id)) return respond(res, { metas: [] });

    const search = req.query.search || '';
    const metas = await listCatalog(type, search);
    respond(res, { metas });
  } catch (error) {
    respond(res, { metas: [] });
  }
});

app.get('/stream/:type/:id.json', async (req, res) => {
  try {
    const { type, id } = req.params;
    if (!manifest.types.includes(type)) return respond(res, { streams: [] });

    const streams = await getStreams(type, id);
    respond(res, { streams });
  } catch (error) {
    respond(res, { streams: [] });
  }
});

app.listen(PORT, () => {
  console.log(`Addon URL: http://127.0.0.1:${PORT}/manifest.json`);
});
