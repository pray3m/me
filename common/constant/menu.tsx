import {
  TbChartLine as AnalyticsIcon,
  TbBrandGithub,
  TbBrandInstagram,
  TbBrandLinkedin,
  TbBrandX,
  TbBug,
  TbCompass,
  TbHome,
  TbLayoutGrid,
  TbMail,
  TbNews,
  TbUser,
} from "react-icons/tb"
import type { MenuItemProps } from "../lib/types"

const iconSize = 20
const iconSizeSocial = 18

export const MENU_ITEMS: MenuItemProps[] = [
  {
    title: "Home",
    href: "/",
    icon: <TbHome size={iconSize} />,
    isShow: true,
    isExternal: false,
  },
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: <TbLayoutGrid size={iconSize} />,
    isShow: true,
    isExternal: false,
  },
  {
    title: "Projects",
    href: "/projects",
    icon: <TbCompass size={iconSize} />,
    isShow: true,
    isExternal: false,
  },
  {
    title: "Blog",
    href: "/blog",
    icon: <TbNews size={iconSize} />,
    isShow: false,
    isExternal: false,
  },
  {
    title: "Tools",
    href: "/tools",
    icon: <TbBug size={iconSize} />,
    isShow: false,
    isExternal: false,
  },
  {
    title: "About",
    href: "/about",
    icon: <TbUser size={iconSize} />,
    isShow: true,
    isExternal: false,
  },
  {
    title: "Contact",
    href: "/contact",
    icon: <TbMail size={iconSize} />,
    isShow: true,
    isExternal: false,
  },
]

export const SOCIAL_MEDIA: MenuItemProps[] = [
  {
    title: "Linkedin",
    href: "https://www.linkedin.com/in/pray3m/",
    icon: <TbBrandLinkedin size={iconSizeSocial} />,
    isShow: true,
    isExternal: true,
  },
  {
    title: "Github",
    href: "https://github.com/pray3m",
    icon: <TbBrandGithub size={iconSizeSocial} />,
    isShow: true,
    isExternal: true,
  },
  {
    title: "Instagram",
    href: "https://instagram.com/pray3m",
    icon: <TbBrandInstagram size={iconSizeSocial} />,
    isShow: true,
    isExternal: true,
  },
  {
    title: "Twitter",
    href: "https://twitter.com/pray3m_",
    icon: <TbBrandX size={iconSizeSocial} />,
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
