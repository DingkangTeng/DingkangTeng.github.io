/**
 * 期刊名（或会议、发布方）后面的文字：`, 139, 107217 · 2026`。
 * 期刊名单独用斜体显示，所以不包含在内；没有期刊名、卷期时，不留多余的逗号和"·"，只剩年份。
 */
export function venueSuffix(venue: string, details: string | null | undefined, year: string): string {
  const rest = venue && details ? `, ${details}` : details ?? ''
  const separator = year && (venue || rest) ? ' · ' : ''
  return rest + separator + year
}
