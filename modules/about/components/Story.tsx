import { type FC } from "react"
import { ABOUT } from "@/common/constant/about"

const Story: FC = () => {
  return (
    <section
      className="text-foreground space-y-4 leading-8"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: ABOUT is trusted static content authored in-repo
      dangerouslySetInnerHTML={{ __html: ABOUT }}
    />
  )
}

export default Story
