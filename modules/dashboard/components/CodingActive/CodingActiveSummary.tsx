import { IconClockCode as WakatimeIcon } from "@tabler/icons-react"
import IconTile from "@/components/ds/icon-tile"
import { getReadStatsData } from "@/modules/dashboard/data/coding-stats"
import Progress from "./Progress"

/**
 * The homepage cut of `CodingActive`: total, daily average, and the top
 * languages — the dashboard keeps the date range, best day and all-time total.
 */
const CodingActiveSummary = async () => {
  const stats = await getReadStatsData()

  const headline = stats
    ? `${stats.human_readable_total} in the last 30 days · ${stats.human_readable_daily_average} a day`
    : "Couldn't reach WakaTime right now."
  const languages = stats?.languages ?? []

  return (
    <div className="border-border overflow-hidden rounded-xl border">
      <div className="flex items-center">
        <IconTile className="mx-4">
          <WakatimeIcon />
        </IconTile>

        <div className="border-border flex min-w-0 flex-1 items-center gap-3 border-l border-dashed py-3.5 pr-4 pl-4">
          <div className="min-w-0 flex-1">
            <h3 className="text-foreground leading-snug font-medium">
              Coding time
            </h3>
            <p className="text-muted-foreground mt-0.5 text-sm">{headline}</p>
          </div>

          <a
            href="https://wakatime.com/@pray3m"
            target="_blank"
            rel="noopener"
            className="text-muted-foreground hover:text-foreground shrink-0 font-mono text-sm transition-colors outline-none focus-visible:underline"
          >
            @pray3m
          </a>
        </div>
      </div>

      {languages.length > 0 && (
        <ul className="border-border text-body space-y-2 border-t border-dashed p-4">
          {languages.map((language) => (
            <li key={language.name}>
              <Progress
                data={language}
                className="bg-linear-to-r from-amber-400 to-rose-600"
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default CodingActiveSummary
