export const pageNames = ['home','projects','experience','skills','journal','about','contact','recruiter'] as const
export type Page = typeof pageNames[number]
export type LocationState = { page: Page; item?: string }
const aliases: Record<string, Page> = { origin:'home', status:'home', atlas:'projects', quests:'projects', career:'experience', jobs:'experience', arsenal:'skills', rucksack:'skills', notes:'journal', shipping:'contact', quick:'recruiter', workshop:'projects' }
const projectIds = ['insw-ecosystem','platform-framework','pengangkut-udara','erp','commerce','envx','starter']
const roleIds = ['mof','nashta','uruz','karkoon','rsud']
export function parseRoute(hash: string, search = ''): LocationState {
  const params = new URLSearchParams(search)
  const quest = params.get('quest')
  const job = params.get('job')
  let raw = hash.replace(/^#\/?/, '')
  if (!raw) raw = quest ? 'projects/' + quest : job ? 'experience/' + job : params.get('tab') || 'home'
  const [rawPage, rawItem] = raw.split('/')
  const item = rawItem === 'lnest' ? 'platform-framework' : rawItem === 'insw' ? 'insw-ecosystem' : rawItem
  const key = rawPage === 'lnest' ? 'platform-framework' : rawPage === 'insw' ? 'insw-ecosystem' : rawPage
  if (projectIds.includes(key)) return { page:'projects', item:key }
  if (roleIds.includes(key)) return { page:'experience', item:key }
  const page = pageNames.includes(key as Page) ? key as Page : Object.hasOwn(aliases,key) ? aliases[key] : 'home'
  if (page === 'projects' && item && (projectIds.includes(item) || item === 'open-source')) return {page,item}
  if (page === 'experience' && item && roleIds.includes(item)) return {page,item}
  if (key === 'workshop') return {page:'projects',item:'open-source'}
  return {page}
}
export const hrefFor = (page: Page, item?: string) => '#/' + page + (item ? '/' + item : '')
