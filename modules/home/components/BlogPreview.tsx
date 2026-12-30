import { IconArrowRight, IconRss } from "@tabler/icons-react"
import Link from "next/link"
import type { FC } from "react"
import SectionHeading from "@/components/ds/section-heading"
import SectionSubHeading from "@/components/ds/section-sub-heading"
import BlogList from "@/modules/blog/components/BlogList"

const BlogPreview: FC = () => {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <SectionHeading title="Latest Articles" icon={<IconRss size={32} />} />
        <SectionSubHeading>
          <Link href="/blog">
            <div className="group text-muted-foreground ease-snappy hover:text-foreground mt-1 flex cursor-pointer gap-1 text-sm transition-colors duration-150">
              <div className="flex">
                View All <span className="ml-1 hidden sm:block"> Articles</span>
              </div>
              <IconArrowRight
                size={22}
                className="ease-snappy transition-transform duration-150 group-hover:translate-x-1"
              />
            </div>
          </Link>
        </SectionSubHeading>
      </div>
      <BlogList />
    </section>
  )
}

export default BlogPreview
