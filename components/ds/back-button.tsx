import { IconArrowLeft } from "@tabler/icons-react"
import Link from "next/link"
import { type FC } from "react"

type Props = {
  url: string
}
const BackButton: FC<Props> = ({ url }) => {
  return (
    <div className="w-fit">
      <Link href={url} passHref>
        <div className="flex w-max items-center gap-1 pb-5 font-medium text-neutral-600 transition-all duration-300 hover:gap-2 dark:text-neutral-400">
          <IconArrowLeft size={20} />
          <span>Back</span>
        </div>
      </Link>
    </div>
  )
}
export default BackButton
