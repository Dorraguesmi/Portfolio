// Finds each project's media automatically: any image or video dropped into
// src/assets/projects/<project id>/ shows up on that project's page.
const files = import.meta.glob('../assets/projects/*/*', {
  eager: true,
  query: '?url',
  import: 'default',
});

const IMAGE = /\.(png|jpe?g|webp|gif|avif)$/i;
const VIDEO = /\.(mp4|webm)$/i;

// "02-checkout-page.png" -> "Checkout page"
function captionFrom(fileName) {
  const words = fileName
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+[-_ ]+/, '')
    .replace(/[-_]+/g, ' ')
    .trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

const mediaById = {};
Object.keys(files)
  .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
  .forEach((path) => {
    const [id, fileName] = path.split('/').slice(-2);
    const media = (mediaById[id] ??= { screenshots: [], video: null });
    if (IMAGE.test(fileName)) {
      media.screenshots.push({ src: files[path], caption: captionFrom(fileName) });
    } else if (VIDEO.test(fileName)) {
      media.video ??= files[path];
    }
  });

export function getProjectMedia(id) {
  return mediaById[id] ?? { screenshots: [], video: null };
}

// Accepts any usual YouTube link (watch, share, shorts, embed).
export function youtubeEmbedUrl(url) {
  const match = url?.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/);
  return match ? `https://www.youtube-nocookie.com/embed/${match[1]}` : null;
}

export function hasDemo(project) {
  return Boolean(getProjectMedia(project.id).video || youtubeEmbedUrl(project.demoVideo));
}
