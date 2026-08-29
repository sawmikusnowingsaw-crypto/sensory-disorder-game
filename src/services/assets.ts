const configuredBase = import.meta.env.VITE_ASSET_BASE || '/assets'
export const ASSET_BASE = configuredBase.replace(/\/$/, '')
export const assetUrl = (path: string) => `${ASSET_BASE}/${path.replace(/^\//, '')}`
