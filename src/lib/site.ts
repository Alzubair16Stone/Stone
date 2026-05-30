import site from '../data/info.json'

export type SiteData = typeof site
export type BentoSection = SiteData['content_structure']['bento_grid_sections'][number]
export type Project = SiteData['content_structure']['projects'][number]

export { site }
