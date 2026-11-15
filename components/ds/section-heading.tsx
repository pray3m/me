import type React from "react"
import type { FC } from "react"

interface Props {
  title: string
  icon?: React.ReactNode
}

const SectionHeading: FC<Props> = ({ title, icon }) => {
  return (
    <div className="text-foreground flex items-center gap-1 text-2xl font-medium tracking-tight">
      {icon && <>{icon}</>}
      <h2>{title}</h2>
    </div>
  )
}

export default SectionHeading
