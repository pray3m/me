import { IconClock, IconEye } from "@tabler/icons-react"
import Link from "next/link"
import type { FC } from "react"
import type { BlogItemProps } from "@/common/lib/types"
import Card from "@/components/ds/card"
import Image from "@/components/ds/image"
import { formatShortDate } from "@/lib/date"

const BlogCard: FC<BlogItemProps> = ({
  title,
  image,
  views,
  date,
  content,
  slug,
}) => {
  const trimmedContent =
    content.slice(0, 100) + (content.length > 100 ? "..." : "")

  return (
    <Link href={`blog/${slug}`}>
      <Card className="border-border flex cursor-pointer flex-col gap-6 border active:scale-[0.98] active:duration-100 sm:flex-row sm:p-5 lg:hover:scale-[102%]">
        <div className="w-full sm:w-40 sm:shrink-0">
          <Image
            src={image}
            width={400}
            height={200}
            sizes="(min-width: 640px) 160px, 100vw"
            alt={title}
            className="h-auto w-full rounded-t-xl sm:rounded-xl"
          />
        </div>
        <div className="mb-5 flex w-full grow flex-col space-y-2 px-5 sm:mb-0 sm:w-4/5 sm:p-0">
          <h3 className="text-muted-foreground lg:hover:text-brand font-medium md:text-lg">
            {title}
          </h3>
          <div className="flex gap-5">
            <div className="flex items-center gap-1">
              <IconClock size={16} />
              <span className="text-xs">{formatShortDate(date)}</span>
            </div>
            <div className="flex items-center gap-1">
              <IconEye size={16} />
              <span className="text-xs">{views}</span>
              <span className="text-xs">views</span>
            </div>
          </div>
          <p className="text-muted-foreground hidden text-sm leading-relaxed sm:block">
            {trimmedContent}
          </p>
        </div>
      </Card>
    </Link>
  )
}

export default BlogCard
