/// <reference types="vite/client" />

declare module 'virtual:uploaded-images' {
  const uploadedImages: Record<string, string>;
  export default uploadedImages;
}
