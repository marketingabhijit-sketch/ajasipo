/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_ANON_KEY?: string;
  readonly VITE_SPLINE_HERO_URL?: string;
  readonly VITE_HERO_VIDEO_AV1?: string;
  readonly VITE_HERO_VIDEO_WEBM?: string;
  readonly VITE_HERO_VIDEO_MP4?: string;
  readonly VITE_HERO_VIDEO_MOBILE_MP4?: string;
  readonly VITE_HERO_POSTER_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
