"use client"

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { Command as CommandPrimitive } from "cmdk"
import dynamic from "next/dynamic"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { useContext, useEffect, useState } from "react"
import {
  TbMoon as DarkModeIcon,
  TbSun as LightModeIcon,
  TbPalette,
  TbSearch,
} from "react-icons/tb"
import { useDebounceValue } from "usehooks-ts"
import { MAX_QUESTION_LENGTH } from "@/common/constant/assistant"
import { EXTERNAL_LINKS, MENU_ITEMS } from "@/common/constant/menu"
import { CommandPaletteContext } from "@/common/context/CommandPaletteContext"
import type { MenuItemProps } from "@/common/lib/types"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { useIsMobile } from "@/hooks/use-mobile"
import QueryNotFound from "@/modules/cmdpalette/components/QueryNotFound"

// The AI SDK client + markdown renderer load only once someone asks a question.
const AiChat = dynamic(() => import("@/modules/cmdpalette/components/AiChat"), {
  ssr: false,
})

interface MenuOptionItemProps extends MenuItemProps {
  click?: () => void
  closeOnSelect: boolean
}

interface MenuOptionProps {
  title: string
  children: MenuOptionItemProps[]
}

export default function CommandPalette() {
  const router = useRouter()
  const isMobile = useIsMobile()

  const [query, setQuery] = useState<string>("")
  const [placeholderIndex, setPlaceholderIndex] = useState(0)
  // The question that opened the AI chat; `null` while browsing commands.
  const [aiQuestion, setAiQuestion] = useState<string | null>(null)
  const { isOpen, setIsOpen } = useContext(CommandPaletteContext)

  const [queryDebounce] = useDebounceValue(query, 300)
  const { resolvedTheme, setTheme } = useTheme()

  const placeholders = [
    "Search or ask anything...",
    "Press Cmd + K anytime to open this palette",
  ]
  const placeholder = placeholders[placeholderIndex]

  useEffect(() => {
    if (isMobile) return
    const timer = setTimeout(() => {
      setPlaceholderIndex((prev) => (prev === 0 ? 1 : 0))
    }, 3000)
    return () => clearTimeout(timer)
  }, [isMobile])

  useEffect(() => {
    if (!isOpen) {
      setQuery("")
      setAiQuestion(null)
    }
  }, [isOpen])

  const menuOptions: MenuOptionProps[] = [
    {
      title: "PAGES",
      children: MENU_ITEMS?.filter((menu) => menu.isShow).map((menu) => ({
        ...menu,
        closeOnSelect: true,
      })),
    },
    {
      title: "EXTERNAL LINKS",
      children: EXTERNAL_LINKS?.filter((menu) => menu.isShow).map((menu) => ({
        ...menu,
        closeOnSelect: true,
      })),
    },
    {
      title: "THEME",
      children: [
        {
          icon:
            resolvedTheme === "dark" ? (
              <LightModeIcon size={20} />
            ) : (
              <DarkModeIcon size={20} />
            ),
          title: `Switch to ${resolvedTheme === "dark" ? "Light" : "Dark"} Mode`,
          click: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
          href: "#",
          isExternal: false,
          closeOnSelect: false,
        },
      ],
    },
  ]

  // Easter egg: the design system page is unlisted — it surfaces here only when the search is "design".
  if (query.trim().toLowerCase() === "design") {
    menuOptions.push({
      title: "✦ FOUND A SECRET",
      children: [
        {
          icon: <TbPalette size={20} />,
          title: "Design system",
          href: "/design",
          isExternal: false,
          closeOnSelect: true,
        },
      ],
    })
  }

  const handleSelect = (menu: MenuOptionItemProps) => {
    setQuery("")
    if (menu.closeOnSelect) setIsOpen(false)

    if (menu.click) {
      menu.click()
      return
    }

    if (menu.isExternal) {
      window.open(menu.href, "_blank", "noopener")
    } else {
      router.push(menu.href as string)
    }
  }

  // Both actions read the live query, not the debounced one: pressing a
  // button right after typing must not send a half-typed question.
  const handleFindGoogle = () => {
    const q = encodeURIComponent(query.trim())
    window.open(`https://www.google.com/search?q=${q}`, "_blank", "noopener")
  }

  const handleAskAiAssistant = () => {
    const question = query.trim().slice(0, MAX_QUESTION_LENGTH)
    if (question) setAiQuestion(question)
  }

  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={setIsOpen}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop className="data-closed:fade-out-0 data-open:fade-in-0 bg-background/70 data-closed:animate-out data-open:animate-in fixed inset-0 z-50 backdrop-blur-sm duration-150" />
        <DialogPrimitive.Popup className="data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 border-border bg-popover text-popover-foreground ring-foreground/10 data-closed:animate-out data-open:animate-in fixed top-[14vh] left-1/2 z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-2xl border shadow-2xl ring-1 duration-150 outline-none">
          <DialogPrimitive.Title className="sr-only">
            Command Palette
          </DialogPrimitive.Title>

          {aiQuestion ? (
            <AiChat question={aiQuestion} onBack={() => setAiQuestion(null)} />
          ) : (
            <Command className="bg-transparent p-0">
              <div className="border-border/70 flex items-center gap-3 border-b px-4">
                <TbSearch className="text-muted-foreground size-5 shrink-0" />
                <CommandPrimitive.Input
                  autoFocus
                  value={query}
                  onValueChange={setQuery}
                  placeholder={placeholder}
                  className="text-body text-foreground placeholder:text-muted-foreground h-14 w-full bg-transparent outline-none"
                />
              </div>

              <CommandList className="max-h-[60vh] p-2">
                {queryDebounce && (
                  <CommandEmpty className="p-0">
                    <QueryNotFound
                      queryDebounce={queryDebounce}
                      handleAskAiAssistant={handleAskAiAssistant}
                      handleFindGoogle={handleFindGoogle}
                    />
                  </CommandEmpty>
                )}
                {menuOptions.map((menu) => (
                  <CommandGroup key={menu.title} heading={menu.title}>
                    {menu.children.map((child) => (
                      <CommandItem
                        key={child.href}
                        value={child.title}
                        onSelect={() => handleSelect(child)}
                        className="cursor-pointer gap-3 rounded-lg px-3 py-2.5"
                      >
                        {child?.icon && <span>{child.icon}</span>}
                        <span>{child.title}</span>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                ))}
              </CommandList>
            </Command>
          )}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
