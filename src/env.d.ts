/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_PTX_KEY: string;
  readonly VITE_APP_PTX_ID: string;
  readonly VITE_APP_GOOGLE_MAP_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// TypeScript 4 的 DOM 型別尚未包含以下方法
interface HTMLDialogElement {
  showModal(): void;
  close(returnValue?: string): void;
}
