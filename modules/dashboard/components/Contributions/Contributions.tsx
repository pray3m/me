import { IconBrandGithub } from "@tabler/icons-react"
import Link from "next/link"
import SectionHeading from "@/components/ds/section-heading"
import SectionSubHeading from "@/components/ds/section-sub-heading"
import { getContributionCalendar } from "@/modules/dashboard/data/contributions"
import Calendar from "./Calendar"
import Overview from "./Overview"

const Contributions = async () => {
  const contributionCalendar = await getContributionCalendar()

  return (
    <section className="flex flex-col gap-y-2">
      <SectionHeading
        title="Contributions"
        icon={<IconBrandGithub className="mr-1" />}
      />

      <SectionSubHeading>
        <p className="text-muted-foreground">
          My Github Contributions from last year.
        </p>
        <Link
          href={"https://github.com/pray3m"}
          target="_blank"
          rel="noopener"
          passHref
          className="text-muted-foreground hover:text-foreground font-mono text-sm"
        >
          @pray3m
        </Link>
      </SectionSubHeading>

      {contributionCalendar ? (
        <div className="space-y-3">
          <Overview data={contributionCalendar} />
          <Calendar data={contributionCalendar} />
        </div>
      ) : (
        <p className="text-muted-foreground text-sm">
          Couldn&apos;t load contributions right now.
        </p>
      )}
    </section>
  )
}

export default Contributions
