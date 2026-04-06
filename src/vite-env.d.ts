/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** База URL API без завершающего слэша. Пусто = относительные /api (прокси в dev, тот же домен в prod). */
  readonly VITE_API_BASE?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
