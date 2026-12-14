#!/usr/bin/env node
// Content check for the site. The pages read straight from src/content/*.json, so a
// missing image, a half-placed callout or a broken link path ships silently. This fails
// the build before that happens.
// Run with `npm run check:content`.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const CATEGORIES = new Set(['AI', 'Mobile', 'Data', 'Audio', 'Desktop', 'Hardware']);
const MEDIA_KEYS = ['cover', 'video', 'videoPoster', 'loop', 'loopPoster'];
const errors = [];

const read = (path) => JSON.parse(readFileSync(join(ROOT, path), 'utf8'));
const fail = (where, message) => errors.push(`${where}  ${message}`);
const localAsset = (where, field, value) => {
  if (typeof value !== 'string' || !value.startsWith('/')) {
    fail(where, `${field} should be a path under /public, got ${JSON.stringify(value)}`);
    return;
  }
  // Public URLs may carry a query string; the file on disk does not.
  const path = join(ROOT, 'public', value.split('?')[0]);
  if (!existsSync(path)) fail(where, `${field} points at a missing file: public${value}`);
};

function checkProjects() {
  const projects = read('src/content/projects.json');
  const slugs = new Set();
  for (const project of projects) {
    const where = `projects.${project.slug ?? '(no slug)'}`;
    if (!project.slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(project.slug)) fail(where, 'slug should be lowercase and hyphenated');
    if (slugs.has(project.slug)) fail(where, 'duplicate slug');
    slugs.add(project.slug);
    if (!CATEGORIES.has(project.category)) fail(where, `unknown category ${JSON.stringify(project.category)}`);
    if (!Number.isInteger(project.year) || project.year < 2015 || project.year > 2100) fail(where, `year looks wrong: ${project.year}`);
    for (const field of ['title', 'summary']) if (!project[field]) fail(where, `${field} is required`);
    if (!project.tags?.length) fail(where, 'tags is empty');

    for (const field of MEDIA_KEYS) if (project[field] !== undefined) localAsset(where, field, project[field]);
    // The card opens a modal only when both the video and its poster exist, so a lone one is dead weight.
    if (project.video && !project.videoPoster) fail(where, 'video needs a videoPoster, or the card has no way to open it');
    if (project.videoPoster && !project.video) fail(where, 'videoPoster has no video');
    if (project.loop && !project.loopPoster) fail(where, 'loop needs a loopPoster, which shows before it plays');
    if (project.videoStatus === 'in-progress' && project.video) fail(where, 'videoStatus is in-progress but a video is set');

    for (const [kind, url] of Object.entries(project.links ?? {})) {
      if (!['demo', 'repo'].includes(kind)) fail(where, `unknown link kind ${JSON.stringify(kind)}`);
      if (typeof url !== 'string' || !/^https:\/\/\S+$/.test(url)) fail(where, `links.${kind} should be an absolute https URL, got ${JSON.stringify(url)}`);
    }
    if (project.visibility === 'private' && Object.keys(project.links ?? {}).length) {
      fail(where, 'a private project renders no links, so links on it are dropped');
    }

    // A callout is drawn only with all four coordinates; two of them would leave a numbered
    // key entry with nothing on the figure (see isCalloutPlaced in src/types/project.ts).
    (project.callouts ?? []).forEach((callout, i) => {
      const coords = ['x', 'y', 'bx', 'by'].filter((key) => callout[key] !== undefined);
      if (coords.length === 0) return;
      if (coords.length !== 4) fail(where, `callout ${i + 1} is partly placed (${coords.join(',')}); give it x, y, bx and by, or none`);
      for (const key of coords) {
        const value = callout[key];
        if (typeof value !== 'number' || value < 0 || value > 100) fail(where, `callout ${i + 1} ${key} should be a percentage between 0 and 100, got ${JSON.stringify(value)}`);
      }
    });
  }
}

function checkCreative() {
  const creative = read('src/content/creative.json');
  creative.photography.photos.forEach((photo, i) => {
    const where = `creative.photography.photos[${i}]`;
    localAsset(where, 'src', photo.src);
    for (const field of ['alt', 'camera', 'stock', 'location']) if (!photo[field]) fail(where, `${field} is required`);
    if (!/^\d{4}-\d{2}(-\d{2})?$/.test(photo.date ?? '')) fail(where, `date should be YYYY-MM or YYYY-MM-DD, got ${JSON.stringify(photo.date)}`);
  });
  creative.music.tracks.forEach((track, i) => {
    const where = `creative.music.tracks[${i}]`;
    if (!track.title || !track.artist) fail(where, 'title and artist are required');
    if (!/^https:\/\/open\.spotify\.com\/\S+$/.test(track.url ?? '')) fail(where, `url should be a Spotify link, got ${JSON.stringify(track.url)}`);
    if (i === 0) localAsset(where, 'cover', track.cover); // Only the first track renders cover art.
  });
  if (!creative.music.tracks.length) fail('creative.music', 'at least one track is needed for the On repeat row');
}

function checkNow() {
  const now = read('src/content/now.json');
  for (const key of ['building', 'term']) {
    for (const field of ['label', 'detail']) if (!now[key]?.[field]) fail(`now.${key}`, `${field} is required`);
  }
  if (now.building?.href && !/^https:\/\//.test(now.building.href)) fail('now.building', 'href should be absolute https');
}

function checkAbout() {
  const about = read('src/content/about.json');
  const { startYear, endYear, asOf } = about.timeline ?? {};
  if (!Number.isInteger(startYear) || !Number.isInteger(endYear) || !/^\d{4}-\d{2}$/.test(asOf ?? '')) {
    fail('about.timeline', 'needs integer startYear and endYear and a YYYY-MM asOf date');
    return;
  }
  const ids = new Set();
  for (const role of [...about.experiences, ...about.leadership]) {
    const where = `about.${role.id ?? '(no id)'}`;
    if (!role.id) fail(where, 'id is required, the timeline links to it');
    if (ids.has(role.id)) fail(where, 'duplicate id, the timeline anchor would jump to the wrong role');
    ids.add(role.id);
    if (!/^\d{4}-\d{2}$/.test(role.start ?? '')) fail(where, `start should be YYYY-MM, got ${JSON.stringify(role.start)}`);
    const end = role.end ?? null;
    if (end !== null && !/^\d{4}-\d{2}$/.test(end)) fail(where, `end should be YYYY-MM or null, got ${JSON.stringify(end)}`);
    // Bars are positioned from startYear to endYear; anything outside lands off the timeline.
    for (const [field, value] of [['start', role.start], ['end', end]]) {
      if (!value) continue;
      const [year, month] = value.split('-').map(Number);
      if (year < startYear || year > endYear || month < 1 || month > 12) fail(where, `${field} ${value} falls outside the timeline (${startYear} to ${endYear})`);
      if (value > asOf) fail(where, `${field} ${value} is after the timeline's asOf ${asOf}`);
    }
    if (end && end < role.start) fail(where, `end ${end} is before start ${role.start}`);
  }
  if (about.coursework.some((course) => !course.code || !course.name)) fail('about.coursework', 'every course needs a code and a name');
}

for (const check of [checkProjects, checkCreative, checkNow, checkAbout]) check();

for (const error of errors) console.error(`error  ${error}`);
console.log(`content check: ${errors.length} error(s)`);
process.exit(errors.length > 0 ? 1 : 0);
