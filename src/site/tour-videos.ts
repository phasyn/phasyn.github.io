// Real English Studio UI using a local sample project. Each screen recording lives at
// <media base>/tour/summer-<key>.mp4 (1920×1080, H.264, AAC instrumental music) with posters
// public/images/tour/<key>-poster.webp (1920 wide) + <key>-poster-960.webp; a recording appears only when its posters exist
// (scripts/site-assets.ts). Upload the mp4 to the media base together with the works.
export type TourVideoKey = 'character-to-shot' | 'pick-take' | 'edit' | 'export' | 'image-studio';
