"use client"

import type { FC } from "react"
import useClock from "@/hooks/use-clock"
import { timeOfDayGreeting } from "@/lib/date"

const Greeting: FC = () => {
  const now = useClock()

  return (
    <h1 className="text-2xl font-semibold tracking-tight lg:text-3xl">
      <span className="font-handwriting text-foreground/80 mb-1 block text-[26px] font-medium tracking-normal lg:text-[30px]">
        {now ? (
          <span className="fade-in-0 slide-in-from-bottom-1 motion-safe:animate-in inline-block duration-500">
            {timeOfDayGreeting(now)},
          </span>
        ) : (
          " "
        )}
      </span>
      <span className="block">
        I&apos;m Prem Gautam.{" "}
        <span
          aria-hidden="true"
          className="animate-waving-hand inline-block origin-[70%_70%]"
        >
          👋
        </span>
      </span>
    </h1>
  )
}

export default Greeting
