import { type FC, type ReactNode } from "react"

interface Props {
  children?: ReactNode
}

const SectionSubHeading: FC<Props> = ({ children }) => {
  return (
    <div className="text-muted-foreground flex flex-col justify-between gap-2 lg:flex-row lg:items-center">
      {children}
    </div>
  )
}

export default SectionSubHeading
