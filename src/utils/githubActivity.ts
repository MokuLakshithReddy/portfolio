import { githubContributionData } from '../data/githubData'

export interface GitHubEvent {
  id: string
  type: string
  created_at: string
  repo: { name: string }
  payload: {
    action?: string
    commits?: Array<{ message: string; sha: string }>
  }
}

export function getMonthPositions() {
  const positions: { month: string; weekIndex: number }[] = []
  let lastMonth = -1
  githubContributionData.weeks.forEach((week, index) => {
    if (week.contributionDays.length > 0) {
      const firstDay = new Date(week.contributionDays[0].date)
      const month = firstDay.getMonth()
      if (month !== lastMonth) {
        positions.push({
          month: firstDay.toLocaleDateString('en-US', { month: 'short' }),
          weekIndex: index,
        })
        lastMonth = month
      }
    }
  })
  return positions
}

export function getLocalTodayIso() {
  const now = new Date()
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-')
}

export function formatRelativeTime(isoString: string): string {
  const diff = Date.now() - new Date(isoString).getTime()
  const minutes = Math.floor(diff / 60000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}

export function formatEventSummary(ev: GitHubEvent): string {
  const repoShort = ev.repo.name.replace('MokuLakshithReddy/', '')
  if (ev.type === 'PushEvent') {
    const msg = ev.payload.commits?.[0]?.message || 'commit'
    return `Pushed "${msg.slice(0, 48)}${msg.length > 48 ? '...' : ''}" to ${repoShort}`
  }
  if (ev.type === 'PullRequestEvent') return `${ev.payload.action || 'Opened'} PR in ${repoShort}`
  return `Activity in ${repoShort}`
}

export function getContributionCellClass(count: number, isToday = false, todayHasActivity = false): string {
  if (count === 0) return isToday && todayHasActivity ? 'bg-[#1D4ED8] border-[#56A5FF]' : 'bg-[#101722] border-[#202B3A]'
  if (count < 3) return 'bg-[#163464] border-[#1E4482]'
  if (count < 6) return 'bg-[#1E53A8] border-[#2866C9]'
  if (count < 10) return 'bg-[#387BFF] border-[#56A5FF]'
  return 'bg-[#56A5FF] border-[#93C5FD]'
}
