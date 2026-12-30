import { IconRosetteDiscountCheck } from "@tabler/icons-react"
import Link from "next/link"
import type { FC } from "react"
import Image from "@/components/ds/image"

interface ProfileHeaderProps {
  imageSize: number
  /**
   * `full` — the desktop sidebar card: name, verified badge, and handle.
   * `compact` — the mobile top bar: just the `pray3m` wordmark.
   */
  variant?: "full" | "compact"
}

const ProfileHeader: FC<ProfileHeaderProps> = ({
  imageSize,
  variant = "full",
}) => {
  return (
    <div className="flex w-full grow items-center gap-4 lg:flex-col lg:items-start">
      <Image
        src="/images/prem.jpg"
        alt="Prem Gautam"
        width={imageSize}
        height={imageSize}
        rounded="rounded-2xl"
        className="ring-border shadow-sm ring-1 lg:hover:scale-105"
      />
      {variant === "compact" ? (
        <Link
          href="/"
          className="text-foreground text-xl leading-none font-semibold tracking-wide"
          aria-label="pray3m — home"
        >
          pray3m
        </Link>
      ) : (
        <div className="min-w-0 space-y-0.5">
          <Link
            href="/"
            passHref
            className="inline-flex max-w-full items-center gap-1.5"
          >
            <span className="truncate text-lg font-medium lg:text-xl">
              Prem Gautam
            </span>
            <IconRosetteDiscountCheck
              aria-hidden="true"
              className="text-background size-4 shrink-0 fill-sky-500"
            />
          </Link>
          <p className="text-muted-foreground text-sm font-medium">@pray3m</p>
        </div>
      )}
    </div>
  )
}

export default ProfileHeader
