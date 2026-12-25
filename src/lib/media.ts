// Large media (films, demo recordings) is hosted outside the Pages artifact.
// Same-origin film paths go through the regional playback route. Other paths use
// the configured media origin or the local review server.
const MEDIA_BASE = (import.meta.env.VITE_MEDIA_BASE as string | undefined)?.replace(/\/$/, '') ?? '/media';

export function mediaUrl(path: string): string {
  if (path.startsWith('/media/')) return path;
  return `${MEDIA_BASE}/${path.replace(/^\//, '')}`;
}
