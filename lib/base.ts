// Static preview on GitHub Pages lives under /<repo>, so public files need that prefix.
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === "1";
export const asset = (p: string) => `${BASE}${p}`;
