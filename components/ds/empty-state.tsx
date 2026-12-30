import { Inbox } from "lucide-react"
import type { FC } from "react"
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
          <Inbox size={48} />
        </EmptyMedia>
        <EmptyDescription>{message}</EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}

export default EmptyState
