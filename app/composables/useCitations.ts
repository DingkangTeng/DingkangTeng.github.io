/** 各个 DOI 的被引情况，来自 OpenAlex */
export interface Citations {
  /** 查询日期，YYYY-MM-DD */
  updated: string
  /** 键是 normalizeDoi() 处理过的 DOI；OpenAlex 没收录的不在里面。id 是 OpenAlex 编号，如 W7134816503 */
  works: Record<string, { id: string, count: number }>
}

/** 一条成果的被引情况 */
export interface CitedBy {
  /** 被引次数 */
  count: number
  /** OpenAlex 上列出引用它的文章的页面 */
  url: string
}

/** 统一 DOI 写法：去掉 https://doi.org/ 前缀，转成小写（DOI 不区分大小写） */
export function normalizeDoi(doi: string) {
  return doi.trim().replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi:)/i, '').toLowerCase()
}

/** 一条成果的全部 DOI：各语言版本可能不同 */
export function doiList(doi: LocalizedText | null | undefined): string[] {
  const values = typeof doi === 'string' ? [doi] : Object.values(doi ?? {})
  return [...new Set(values.flatMap(value => value ? [normalizeDoi(value)] : []))]
}

/** 一条成果的被引情况：各语言版本算同一条成果，被引次数相加，链接列出引用任一版本的文章 */
export function citedBy(citations: Citations | null | undefined, doi: LocalizedText | null | undefined): CitedBy | undefined {
  const works = doiList(doi).flatMap(key => citations?.works[key] ?? [])
  if (!works.length) {
    return undefined
  }
  return {
    count: works.reduce((sum, work) => sum + work.count, 0),
    url: `https://openalex.org/works?filter=cites:${works.map(work => work.id).join('|')}`
  }
}

/** OpenAlex 一次最多查这么多个 DOI */
const BATCH = 50

/**
 * 按 DOI 向 OpenAlex 查被引次数（公开接口，不需要密钥）。
 * 查不到时返回 null，不报错：引用数只是附加信息，不能影响网站部署和页面显示。
 */
async function fetchCitations(dois: string[]): Promise<Citations | null> {
  const unique = [...new Set(dois.map(normalizeDoi))]
  const batches = Array.from({ length: Math.ceil(unique.length / BATCH) }, (_, i) =>
    unique.slice(i * BATCH, (i + 1) * BATCH)
  )
  try {
    const responses = await Promise.all(batches.map(batch =>
      $fetch<{ results: { id: string, doi: string, cited_by_count: number }[] }>('https://api.openalex.org/works', {
        query: {
          'filter': `doi:${batch.join('|')}`,
          'select': 'id,doi,cited_by_count',
          'per-page': 100
        },
        timeout: 8000,
        retry: 1
      })
    ))
    const works: Citations['works'] = {}
    for (const { id, doi, cited_by_count: count } of responses.flatMap(response => response.results)) {
      const key = normalizeDoi(doi)
      // 同一个 DOI 偶尔有重复记录，取被引次数较大的那条
      if (count >= (works[key]?.count ?? 0)) {
        // id 形如 https://openalex.org/W7134816503，只留最后的编号
        works[key] = { id: id.split('/').pop() ?? id, count }
      }
    }
    // sv-SE 的日期格式就是 YYYY-MM-DD；用当地日期，否则美国晚上打开会显示成明天
    return { updated: new Date().toLocaleDateString('sv-SE'), works }
  } catch (error) {
    console.warn('[citations] OpenAlex 查询失败：', error instanceof Error ? error.message : error)
    return null
  }
}

/** 浏览器里同一次访问只查一次；失败了下次进入页面再试 */
let latest: Promise<Citations | null> | undefined
function fetchLatest(dois: string[]) {
  latest ??= fetchCitations(dois).then((result) => {
    if (!result) {
      latest = undefined
    }
    return result
  })
  return latest
}

/**
 * 被引次数：部署时查一次写进页面，访客打开页面后再查一次换成最新的；
 * 访客那边查不到就继续显示部署时的数字。
 */
export function useCitations(dois: () => string[]) {
  const asyncData = useAsyncData(
    'citations',
    () => import.meta.client ? fetchLatest(dois()) : fetchCitations(dois()),
    // 站内跳转时不等查询结果，先显示页面
    { lazy: true }
  )

  onMounted(async () => {
    const result = await fetchLatest(dois())
    if (result) {
      asyncData.data.value = result
    }
  })

  return asyncData
}
