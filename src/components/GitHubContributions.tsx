import React, { useState, useEffect, useCallback } from 'react'
import { githubContributionData, type ContributionDay } from '../data/githubData'
import { ExternalLink, RefreshCw, Radio } from 'lucide-react'
import {
  formatEventSummary,
  formatRelativeTime,
  getContributionCellClass,
  getLocalTodayIso,
  getMonthPositions,
  type GitHubEvent,
} from '../utils/githubActivity'

export const GitHubContributions: React.FC = () => {
  const [hoveredDay, setHoveredDay] = useState<{ day: ContributionDay; x: number; y: number } | null>(null)
  const [latestEvent, setLatestEvent] = useState<GitHubEvent | null>(null)
  const [isFetchingLive, setIsFetchingLive] = useState(false)
  const [liveSyncedTime, setLiveSyncedTime] = useState<string>('snapshot')
  const [todayHasActivity, setTodayHasActivity] = useState(false)
  const [todayIso] = useState(getLocalTodayIso)

  const monthPositions = getMonthPositions()

  const fetchLiveGitHubEvents = useCallback(async () => {
    setIsFetchingLive(true)
    try {
      const res = await fetch('https://api.github.com/users/MokuLakshithReddy/events?per_page=10')
      if (res.ok) {
        const events: GitHubEvent[] = await res.json()
        if (events && events.length > 0) {
          setLatestEvent(events[0])
          setLiveSyncedTime(formatRelativeTime(events[0].created_at))
          const hasToday = events.some((event) => {
            const d = new Date(event.created_at)
            const localDate = [
              d.getFullYear(),
              String(d.getMonth() + 1).padStart(2, '0'),
              String(d.getDate()).padStart(2, '0'),
            ].join('-')
            return localDate === todayIso
          })
          setTodayHasActivity(hasToday)
        }
      }
    } catch {
      // Fallback cleanly to bundled snapshot
    } finally {
      setIsFetchingLive(false)
    }
  }, [todayIso])

  useEffect(() => {
    void fetchLiveGitHubEvents()
    const interval = setInterval(() => {
      void fetchLiveGitHubEvents()
    }, 15 * 60 * 1000)
    return () => clearInterval(interval)
  }, [fetchLiveGitHubEvents])

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-[#AAB5C4]/14 bg-[#171E29] p-5 sm:p-7">
      <div className="mb-5 flex flex-col justify-between gap-4 border-b border-[#AAB5C4]/10 pb-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-[19px] font-bold text-[#F1F3F6] sm:text-[21px]">
            {githubContributionData.totalContributions.toLocaleString()} contributions in the snapshot year
          </h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] text-[#8D9BAE]">
            <span className="inline-flex items-center gap-1 rounded border border-[#387BFF]/30 bg-[#387BFF]/10 px-2 py-0.5 text-[#56A5FF]">
              <Radio className="h-3 w-3" aria-hidden="true" />
              GitHub Snapshot + Public Events
            </span>
            <span>
              Synced{' '}
              {new Date(githubContributionData.lastSyncedAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => void fetchLiveGitHubEvents()}
            disabled={isFetchingLive}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#AAB5C4]/15 bg-[#101722] px-3 py-1.5 font-mono-tech text-[11px] text-[#AAB5C4] transition-colors hover:border-[#387BFF]/50 hover:text-[#F1F3F6] cursor-pointer"
          >
            <RefreshCw className={`h-3 w-3 ${isFetchingLive ? 'animate-spin text-[#56A5FF]' : ''}`} aria-hidden="true" />
            <span>{isFetchingLive ? 'Refreshing...' : 'Refresh'}</span>
          </button>
          <a
            href="https://github.com/MokuLakshithReddy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#AAB5C4]/15 bg-[#101722] px-3 py-1.5 font-mono-tech text-[11px] text-[#56A5FF] transition-colors hover:border-[#387BFF]/50 hover:text-[#F1F3F6] no-underline"
          >
            <span>@MokuLakshithReddy</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      {latestEvent && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#AAB5C4]/10 bg-[#101722] px-3.5 py-2 font-mono-tech text-[11.5px] text-[#AAB5C4]">
          <span className="truncate">{formatEventSummary(latestEvent)}</span>
          <span className="text-[#8D9BAE]">{liveSyncedTime}</span>
        </div>
      )}

      <div className="w-full overflow-x-auto pb-2 scrollbar-thin">
        <div className="min-w-[760px]">
          <div className="mb-1.5 grid grid-cols-[30px_repeat(53,minmax(0,1fr))] font-mono-tech text-[10.5px] text-[#8D9BAE]">
            <div />
            {githubContributionData.weeks.map((_, weekIdx) => {
              const matchedMonth = monthPositions.find((m) => m.weekIndex === weekIdx)
              return (
                <div key={weekIdx} className="overflow-visible whitespace-nowrap text-left">
                  {matchedMonth ? matchedMonth.month : ''}
                </div>
              )
            })}
          </div>

          <div className="grid grid-cols-[30px_repeat(53,minmax(0,1fr))] gap-1">
            <div className="grid grid-rows-7 gap-1 pt-0.5 font-mono-tech text-[9.5px] text-[#8D9BAE]">
              <div className="leading-[10px]" />
              <div className="leading-[10px]">Mon</div>
              <div className="leading-[10px]" />
              <div className="leading-[10px]">Wed</div>
              <div className="leading-[10px]" />
              <div className="leading-[10px]">Fri</div>
              <div className="leading-[10px]" />
            </div>

            {githubContributionData.weeks.map((week, weekIdx) => (
              <div key={weekIdx} className="flex flex-col gap-1">
                {week.contributionDays.map((day, dayIdx) => {
                  const isToday = day.date === todayIso
                  return (
                    <div
                      key={dayIdx}
                      onMouseEnter={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect()
                        setHoveredDay({ day, x: rect.left + rect.width / 2, y: rect.top })
                      }}
                      onMouseLeave={() => setHoveredDay(null)}
                      className={`aspect-square w-full rounded-[2px] border transition-colors ${getContributionCellClass(day.contributionCount, isToday, todayHasActivity)}`}
                      title={`${day.contributionCount} contributions on ${day.date}`}
                    />
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {hoveredDay && (
        <div
          className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-full rounded border border-[#AAB5C4]/25 bg-[#0B0F16] px-2.5 py-1.5 font-mono-tech text-[11px] text-[#F1F3F6] shadow-xl"
          style={{ left: hoveredDay.x, top: hoveredDay.y - 8 }}
        >
          <span className="font-semibold text-[#56A5FF]">{hoveredDay.day.contributionCount} contributions</span> on{' '}
          {new Date(hoveredDay.day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </div>
      )}
    </div>
  )
}
