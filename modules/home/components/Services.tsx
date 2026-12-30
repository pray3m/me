import { IconSend } from "@tabler/icons-react"
import Image from "next/image"
import Link from "next/link"
import type { FC } from "react"
import { CLIENT_IMAGES } from "@/common/constant/client"
import Button from "@/components/ds/button"
import IconTile from "@/components/ds/icon-tile"
import Marquee from "@/components/ds/marquee"
import SectionHeading from "@/components/ds/section-heading"
import { siteConfig } from "@/lib/seo"

// The logo list is short, so repeat it until the track is wider than the
// content column — Marquee duplicates the track once more for a seamless loop.
const LOGO_LOOP = Array.from({ length: 4 }, () => CLIENT_IMAGES).flat()

const Services: FC = () => {
  return (
    <section className="space-y-5">
      <div className="space-y-3">
        <SectionHeading title="What I've been working on" />
        <p className="text-body">
          I help companies and startups turn ideas into real products — from the
          interface people use down to the backend and infrastructure behind it.
          A few of the companies and products I&apos;ve worked on:
        </p>
      </div>
      <ul className="sr-only">
        {CLIENT_IMAGES.map((image) => (
          <li key={image.src}>{image.alt}</li>
        ))}
      </ul>
      <div className="border-border overflow-hidden rounded-xl border">
        <div aria-hidden="true" className="border-border border-b py-4">
          <Marquee duration="20s">
            {LOGO_LOOP.map((image, index) => (
              <Image
                key={`${image.src}-${index}`}
                src={image.src}
                alt=""
                width={48}
                height={48}
                className="border-border bg-muted ring-border/50 ring-offset-background size-12 rounded-md border p-2 ring-1 ring-offset-1"
              />
            ))}
          </Marquee>
        </div>
        <div className="flex items-center">
          <IconTile className="mx-4">
            <IconSend />
          </IconTile>
          <div className="border-border flex flex-1 flex-col gap-3 border-l border-dashed p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-foreground leading-snug font-medium">
                Let&apos;s work together!
              </h3>
              {/* The address is spelled out, not just linked through to
                  /contact — this is the page's one conversion action, so it
                  shouldn't cost a navigation. */}
              <p className="text-muted-foreground mt-0.5 text-sm">
                I&apos;m open for freelance projects — email me at{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-foreground hover:text-brand focus-visible:ring-brand rounded-sm font-medium underline underline-offset-2 transition-colors outline-none focus-visible:ring-2"
                >
                  {siteConfig.email}
                </a>{" "}
                and let&apos;s see how we can collaborate.
              </p>
            </div>
            <Button
              nativeButton={false}
              render={<Link href="/contact" />}
              size="sm"
              className="self-start sm:self-auto"
            >
              Contact me
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
