import type { ProjectsCollectionItem, PublicationsCollectionItem } from '@nuxt/content'

/** 成果列表里的一条：可能来自 content/publications/，也可能是写了 publication 的项目 */
export interface PublicationEntry {
  id: string
  /** 点击标题进入的页面：论文页或项目页 */
  path: string
  title: LocalizedText
  authors: string[]
  date: string
  type: PublicationsCollectionItem['type']
  status?: PublicationsCollectionItem['status']
  /** 期刊、会议或发布方；不写或留空时只显示年份 */
  venue?: LocalizedText
  details?: string
  /** 各语言版本的 DOI 不同时是 { en, zh }，显示时用 lt() 取当前语言的 */
  doi?: LocalizedText
  featured?: boolean
  tags?: string[]
  links?: PublicationsCollectionItem['links']
}

/** 按日期从新到旧 */
function byDate(a: PublicationEntry, b: PublicationEntry) {
  return b.date.localeCompare(a.date)
}

/** 一个项目"列入成果"的全部记录（publication 写一条或写成列表都可以），新的在前 */
export function projectPublications(
  project: Pick<ProjectsCollectionItem, 'id' | 'path' | 'title' | 'date' | 'tags' | 'links' | 'publication'>
): PublicationEntry[] {
  return [project.publication ?? []].flat().map((record, index) => ({
    ...record,
    id: `${project.id}#${index}`,
    path: project.path,
    title: record.title ?? project.title,
    // YAML 里只写年份（date: 2026）读出来是数字
    date: String(record.date ?? project.date),
    tags: project.tags,
    links: record.links ?? project.links
  })).sort(byDate)
}

/** 合并论文和"列入成果"的项目，按日期从新到旧排序 */
export async function fetchPublicationEntries(): Promise<PublicationEntry[]> {
  const [papers, projects] = await Promise.all([
    queryCollection('publications')
      .select('id', 'path', 'title', 'authors', 'date', 'type', 'status', 'venue', 'details', 'doi', 'featured', 'tags', 'links')
      .all(),
    queryCollection('projects')
      .select('id', 'path', 'title', 'date', 'tags', 'links', 'publication')
      .all()
  ])

  const entries: PublicationEntry[] = [
    ...papers.map(paper => ({ ...paper, date: String(paper.date) })),
    ...projects.flatMap(projectPublications)
  ]

  return entries.sort(byDate)
}

/**
 * 成果列表。
 * @param limit 只取前几条（首页"近期成果"用）
 */
export function usePublicationList(limit?: number) {
  return useAsyncData(`publication-list-${limit ?? 'all'}`, async () => {
    const entries = await fetchPublicationEntries()
    return limit ? entries.slice(0, limit) : entries
  })
}
