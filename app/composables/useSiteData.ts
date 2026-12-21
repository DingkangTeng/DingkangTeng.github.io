/** content/profile.yml */
export function useProfile() {
  return useAsyncData('profile', () => queryCollection('profile').first())
}

/**
 * 履历：content/experience/ 下的各个文件，合在一起返回。
 * 列表直接是数组；资格证书、获奖情况是 { rows, items }（rows 不写就全部显示）。
 */
export function useExperience() {
  return useAsyncData('experience', async () => {
    const [education, work, service, qualifications, awards, skills, languages] = await Promise.all([
      queryCollection('education').first(),
      queryCollection('work').first(),
      queryCollection('service').first(),
      queryCollection('qualifications').first(),
      queryCollection('awards').first(),
      queryCollection('skills').first(),
      queryCollection('languages').first()
    ])
    return {
      education: education?.items ?? [],
      work: work?.items ?? [],
      /** 学术服务：各类别，每类 { title, icon?, rows?, items } */
      service: service?.items ?? [],
      qualifications: { rows: qualifications?.rows ?? undefined, items: qualifications?.items ?? [] },
      awards: { rows: awards?.rows ?? undefined, items: awards?.items ?? [] },
      skills: skills?.items ?? [],
      languages: languages?.items ?? []
    }
  })
}

/** content/collaborators.yml，返回 { id: { name, link? } } */
export function useCollaborators() {
  return useAsyncData('collaborators', () => queryCollection('collaborators').first(), {
    transform: data => data?.people ?? {}
  })
}

/** content/links.yml，返回友情链接列表 */
export function useFriendLinks() {
  return useAsyncData('friend-links', () => queryCollection('friendLinks').first(), {
    transform: data => data?.links ?? []
  })
}

export interface ResolvedAuthor {
  name: string
  link?: string
  /** 是否为站点主人本人（在作者列表里加粗） */
  me: boolean
  /** 是否有中日韩文字的姓名（GB/T 7714 据此把英文姓名当作汉语拼音，名用全称） */
  cjk: boolean
}

/** 多语言姓名里是否有一种含中日韩文字 */
function hasCjkName(name: LocalizedText | null | undefined): boolean {
  if (!name) {
    return false
  }
  return (typeof name === 'string' ? [name] : Object.values(name)).some(value => !!value && hasCjk(value))
}

/**
 * 把论文 authors 里的 ID 解析成当前语言的姓名和链接。
 * `me` 指本人（姓名取自 profile.yml）；不在名录里的 ID 原样当作姓名显示。
 * 传入 nameLocale 时按指定语言取姓名（APA 引用按文献本身的语言写作者名）。
 */
export function useAuthors() {
  const { locale } = useI18n()
  const { data: profile } = useProfile()
  const { data: people } = useCollaborators()

  function resolveAuthor(id: string, nameLocale?: string): ResolvedAuthor {
    const lt = (value: LocalizedText | null | undefined) => localize(value, nameLocale ?? locale.value)
    if (id === 'me') {
      return { name: lt(profile.value?.name) || id, me: true, cjk: hasCjkName(profile.value?.name) }
    }
    const person = people.value?.[id]
    if (!person) {
      return { name: id, me: false, cjk: hasCjk(id) }
    }
    return { name: lt(person.name) || id, link: person.link, me: false, cjk: hasCjkName(person.name) }
  }

  return { resolveAuthor }
}
