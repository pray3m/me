import { BiLogoGoogle as GoogleIcon } from "react-icons/bi"
import { HiOutlineChat as AiIcon } from "react-icons/hi"
import Button from "@/components/ds/button"

interface Props {
  queryDebounce: string
  handleAskAiAssistant: () => void
  handleFindGoogle: () => void
}

const QueryNotFound = ({
  queryDebounce,
  handleAskAiAssistant,
  handleFindGoogle,
}: Props) => {
  return (
    <div className="flex flex-col items-center space-y-5 pt-5 pb-10">
      <div className="text-muted-foreground space-y-2 text-center">
        <p>
          No result found about
          <span className="text-muted-foreground mr-2 ml-1 italic">
            `{queryDebounce}`
          </span>
          in this website.
        </p>
        <p className="text-muted-foreground">
          Ask my AI Assistant or find in Google instead?
        </p>
      </div>
      <div className="flex w-full flex-col justify-center gap-3 lg:flex-row">
        <Button
          onClick={handleAskAiAssistant}
          className="justify-center !bg-green-600"
        >
          <AiIcon size={20} /> Ask AI Assistant
        </Button>
        <Button
          onClick={handleFindGoogle}
          className="justify-center !bg-indigo-600"
        >
          <GoogleIcon size={20} />
          Find in Google
        </Button>
      </div>
      <p className="text-muted-foreground text-sm">
        Press `ESC` to close this window
      </p>
    </div>
  )
}

export default QueryNotFound
