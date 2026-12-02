/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BOOKING_API_URL?: string;
  readonly VITE_GOOGLE_TAG_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
