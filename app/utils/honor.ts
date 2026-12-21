/** 一条资格证书、奖项或学术服务（HonorItem 显示一条，HonorList 显示一组） */
export interface Honor {
  title: LocalizedText
  /** 第二行，可以不写 */
  issuer?: LocalizedText | null
  issuerUrl?: string | null
  /** 排序用的日期；没有 when 时也用来显示（到月） */
  date: string
  /** 已经格式化好的时间（如学术服务的年份），有就代替 date 显示 */
  when?: string
  url?: string | null
  /** 可选的 logo，不写就显示图标 */
  logo?: string | null
  summary?: LocalizedText | null
}
