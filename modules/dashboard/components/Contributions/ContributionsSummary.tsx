import { IconBrandGithub as GithubIcon } from "@tabler/icons-react"
import IconTile from "@/components/ds/icon-tile"
import {
  countThisWeek,
  getContributionCalendar,
} from "@/modules/dashboard/data/contributions"
import Calendar from "./Calendar"

/**
 * The homepage cut of `Contributions`: the heatmap and a one-line headline,
 * without the four stat tiles the dashboard spells out.
 */
const ContributionsSummary = async () => {
  const calendar = await getContributionCalendar()

  const headline = calendar
    ? `${calendar.totalContributions.toLocaleString("en-US")} contributions in the last year · ${countThisWeek(calendar)} this week`
    : "Couldn't reach GitHub right now."

  return (
    <div className="border-border overflow-hidden rounded-xl border">
      <div className="flex items-center">
        <IconTile className="mx-4">
          <GithubIcon />
        </IconTile>

        <div className="border-border flex min-w-0 flex-1 items-center gap-3 border-l border-dashed py-3.5 pr-4 pl-4">
          <div className="min-w-0 flex-1">
            <h3 className="text-foreground leading-snug font-medium">GitHub</h3>
            <p className="text-muted-foreground mt-0.5 text-sm">{headline}</p>
          </div>

          <a
            href="https://github.com/pray3m"
            target="_blank"
            rel="noopener"
            className="text-muted-foreground hover:text-foreground shrink-0 font-mono text-sm transition-colors outline-none focus-visible:underline"
          >
            @pray3m
          </a>
        </div>
      </div>

      {calendar && (
        <div className="border-border space-y-3 border-t border-dashed p-4">
          <Calendar data={calendar} />
        </div>
      )}
    </div>
  )
}

export default ContributionsSummary
