// The 3D renders by file name: a still for every project, skill group and job,
// and the looping animation that starts from that same still.
const byName = (files) =>
  Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]));

export const renders = byName(import.meta.glob('../assets/renders/*.webp', { eager: true, query: '?url', import: 'default' }));
export const loops = byName(import.meta.glob('../assets/renders/*.mp4', { eager: true, query: '?url', import: 'default' }));
