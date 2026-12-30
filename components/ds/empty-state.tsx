import type { FC } from "react"
import { TbInbox } from "react-icons/tb"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
} from "@/components/ui/empty"

interface Props {
  message: string
}

const EmptyState: FC<Props> = ({ message }) => {
  return (
    <Empty className="text-muted-foreground py-3">
      <EmptyHeader>
        <EmptyMedia>
          <TbInbox size={48} />
        </EmptyMedia>
        <EmptyDescription>{message}</EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}

export default EmptyState
