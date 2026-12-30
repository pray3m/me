import {
  IconChartLine as AnalyticsIcon,
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandX,
  IconBug,
  IconCompass,
  IconHome,
  IconLayoutGrid,
  IconMail,
  IconNews,
  IconUser,
} from "@tabler/icons-react"
import type { MenuItemProps } from "../lib/types"

const iconSize = 20
const iconSizeSocial = 18

export const MENU_ITEMS: MenuItemProps[] = [
  {
    title: "Home",
    href: "/",
    icon: <IconHome size={iconSize} />,
    isShow: true,
    isExternal: false,
  },
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: <IconLayoutGrid size={iconSize} />,
    isShow: true,
    isExternal: false,
  },
  {
    title: "Projects",
    href: "/projects",
    icon: <IconCompass size={iconSize} />,
    isShow: true,
    isExternal: false,
  },
  {
    title: "Blog",
    href: "/blog",
    icon: <IconNews size={iconSize} />,
    isShow: false,
    isExternal: false,
  },
  {
    title: "Tools",
    href: "/tools",
    icon: <IconBug size={iconSize} />,
    isShow: false,
    isExternal: false,
  },
  {
    title: "About",
    href: "/about",
    icon: <IconUser size={iconSize} />,
    isShow: true,
    isExternal: false,
  },
  {
    title: "Contact",
    href: "/contact",
    icon: <IconMail size={iconSize} />,
    isShow: true,
    isExternal: false,
  },
]

export const SOCIAL_MEDIA: MenuItemProps[] = [
  {
    title: "Linkedin",
    href: "https://www.linkedin.com/in/pray3m/",
    icon: <IconBrandLinkedin size={iconSizeSocial} />,
    isShow: true,
    isExternal: true,
  },
  {
    title: "Github",
    href: "https://github.com/pray3m",
    icon: <IconBrandGithub size={iconSizeSocial} />,
    isShow: true,
    isExternal: true,
  },
  {
    title: "Instagram",
    href: "https://instagram.com/pray3m",
    icon: <IconBrandInstagram size={iconSizeSocial} />,
    isShow: true,
    isExternal: true,
  },
  {
    title: "Twitter",
    href: "https://twitter.com/pray3m_",
    icon: <IconBrandX size={iconSizeSocial} />,
    isShow: true,
    isExternal: true,
  },
]

export const EXTERNAL_LINKS: MenuItemProps[] = [
  {
    title: "Analytics",
    href: "https://us.umami.is/share/9Kv5WwvTGEXVmx0W/premgautam.me",
    icon: <AnalyticsIcon size={iconSizeSocial} />,
    isShow: true,
    isExternal: true,
  },
]
