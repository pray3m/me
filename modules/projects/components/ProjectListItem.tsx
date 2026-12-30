import {
  IconArrowRight,
  IconChevronDown,
  IconLink as LinkIcon,
} from "@tabler/icons-react"
import Link from "next/link"
import type { FC } from "react"
import IconTile from "@/components/ds/icon-tile"
import Tag from "@/components/ds/tag"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ds/tooltip"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

type Props = Project & {
  defaultOpen?: boolean
}

const ProjectListItem: FC<Props> = ({
  title,
  slug,
  description,
  period,
  role,
  stacks,
  highlights,
  link_demo,
  link_github,
  defaultOpen = false,
}) => {
  const externalLink = link_demo || link_github
  const meta = [period, role].filter(Boolean).join(" · ")

  return (
    <li className="border-border border-b last:border-b-0">
      <Collapsible defaultOpen={defaultOpen} className="group/project">
        <div className="hover:bg-accent/60 relative flex items-center transition-colors">
          <IconTile className="mx-4">{title.charAt(0).toUpperCase()}</IconTile>

          <div className="border-border flex min-w-0 flex-1 items-center gap-3 border-l border-dashed py-3.5 pr-4 pl-4">
            <div className="min-w-0 flex-1">
              <h3 className="text-foreground leading-snug font-medium">
                <CollapsibleTrigger className="text-left outline-none focus-visible:underline">
                  <span aria-hidden="true" className="absolute inset-0" />
                  {title}
                </CollapsibleTrigger>
              </h3>
              {meta && (
                <p className="text-muted-foreground mt-0.5 truncate text-sm">
                  {meta}
                </p>
              )}
            </div>

            {externalLink && (
              <Tooltip>
                <TooltipTrigger
                  delay={50}
                  render={
                    <a
                      href={externalLink}
                      target="_blank"
                      rel="noopener"
                      aria-label={`Open ${title}`}
                      className="text-muted-foreground hover:text-foreground focus-visible:ring-brand relative flex size-6 shrink-0 items-center justify-center rounded-sm transition-colors outline-none after:absolute after:-inset-2 focus-visible:ring-2"
                    />
                  }
                >
                  <LinkIcon size={15} />
                </TooltipTrigger>
                <TooltipContent>Open project</TooltipContent>
              </Tooltip>
            )}
            <IconChevronDown
              aria-hidden="true"
              size={16}
              className="text-muted-foreground shrink-0 transition-transform duration-200 group-data-open/project:rotate-180"
            />
          </div>
        </div>

        <CollapsibleContent
          hiddenUntilFound
          className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
        >
          <div className="border-border text-body space-y-4 border-t border-dashed p-4">
            <p>{description}</p>

            {highlights && highlights.length > 0 && (
              <ul className="marker:text-muted-foreground list-disc space-y-1 pl-5">
                {highlights.slice(0, 3).map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            )}

            <ul className="flex flex-wrap gap-1.5">
              {stacks.map((stack) => (
                <li key={stack} className="flex">
                  <Tag>{stack}</Tag>
                </li>
              ))}
            </ul>

            <Link
              href={`/projects/${slug}`}
              className="group/link text-brand hover:text-brand-hover inline-flex items-center gap-1 text-sm font-medium transition-colors outline-none focus-visible:underline"
            >
              Read case study
              <IconArrowRight
                size={14}
                className="transition-transform group-hover/link:translate-x-0.5"
              />
            </Link>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </li>
  )
}

export default ProjectListItem
