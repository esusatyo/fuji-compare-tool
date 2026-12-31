// /feed.xml: an Atom feed of new articles, guides and cameras, written by
// generate-seo.js. Deterministic: every date is recorded (an article's publish
// date, a guide's sitemap <lastmod>, the camera ledger), never the build time.
//
// The data has no "added on" date, so content/camera-ledger.json keeps one:
// `listed` maps <brand>:<slug> to the day the camera was first listed (seeded
// from git history, cameras added since 1 December 2026), and `beforeFeed`
// names the cameras that were already there. A new camera goes into `listed`
// with node scripts/record-new-cameras.js; tests/data/feed.test.js fails
// until it has.
'use strict';

const FEED_LEDGER = 'content/camera-ledger.json';
const FEED_FILE = 'feed.xml';
const FEED_LIMIT = 30;
const FEED_TYPE = 'application/atom+xml';

const xml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const feedTitle = site => `${site.siteName}: new articles, guides and cameras`;

// The autodiscovery <link>. `prefix` leads from the page back to the root.
const feedLinkTag = (site, prefix) => `<link rel="alternate" type="${FEED_TYPE}" title="${xml(feedTitle(site))}" href="${prefix}${FEED_FILE}">`;

// Cameras in the ledger that still exist, as feed entries.
function cameraFeedEntries(site, brandData, listed) {
  return Object.entries(listed).flatMap(([key, date]) => {
    const [brand, slug] = key.split(':');
    const data = brandData[brand];
    const cam = data && data.CAMERAS[slug];
    if (!cam) return [];
    const maker = data.BRAND_CONFIG.name;
    const name = cam.name.toLowerCase().startsWith(maker.toLowerCase()) ? cam.name : `${maker} ${cam.name}`;
    return [{
      id: `tag:${new URL(site.baseUrl).host},2026:camera/${brand}/${slug}`,
      // The data records a launch year only, so "new" means launched in the
      // calendar year it was added. Anything older says when it launched.
      title: cam.year >= Number(date.slice(0, 4)) ? `New camera: ${name}` : `Added to the site: ${name} (${cam.year})`,
      url: `${site.baseUrl}/${brand}/#cameras=${slug}`,
      summary: `${name} is now listed. Compare it side by side with any other camera.`,
      published: date,
      updated: date,
    }];
  });
}

// entries: [{ id?, title, url, summary, published, updated }], dates YYYY-MM-DD.
function atomFeed(site, entries, limit = FEED_LIMIT) {
  const newest = [...entries]
    .sort((a, b) => b.updated.localeCompare(a.updated) || a.url.localeCompare(b.url))
    .slice(0, limit);
  const at = date => `${date}T00:00:00Z`;
  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <id>${xml(site.baseUrl)}/</id>
  <title>${xml(feedTitle(site))}</title>
  <updated>${at(newest.length ? newest[0].updated : '2026-12-01')}</updated>
  <author><name>${xml(site.siteName)}</name></author>
  <link rel="self" type="${FEED_TYPE}" href="${xml(site.baseUrl)}/${FEED_FILE}"/>
  <link rel="alternate" type="text/html" href="${xml(site.baseUrl)}/"/>
${newest.map(e => `  <entry>
    <id>${xml(e.id || e.url)}</id>
    <title>${xml(e.title)}</title>
    <link rel="alternate" type="text/html" href="${xml(e.url)}"/>
    <published>${at(e.published)}</published>
    <updated>${at(e.updated)}</updated>
    <summary>${xml(e.summary)}</summary>
  </entry>`).join('\n')}
</feed>
`;
}

module.exports = { FEED_LEDGER, FEED_FILE, FEED_LIMIT, FEED_TYPE, feedTitle, feedLinkTag, cameraFeedEntries, atomFeed };
