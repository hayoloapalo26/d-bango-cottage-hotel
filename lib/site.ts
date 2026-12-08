import { explore, facilities, services, stay, type CatalogItem } from "@/lib/catalog";
import { journalCategories } from "@/lib/journal";

const menuItems = (root: string, items: readonly CatalogItem[]) =>
  items.map(({ slug, title, menuLabel }) => ({ label: menuLabel ?? title, href: `${root}/${slug}` }));

export const navigation = [
  {
    label: "About",
    href: "/about",
    items: [
      { label: "Our Story", href: "/about#our-story" },
      { label: "Location", href: "/about#location" },
      { label: "Concept", href: "/about#concept" },
    ],
  },
  { label: "Stay", href: "/room", items: menuItems("/room", stay) },
  { label: "Facilities", href: "/facilities", items: menuItems("/facilities", facilities) },
  { label: "Explore", href: "/explore", items: menuItems("/explore", explore) },
  { label: "Services", href: "/services", items: menuItems("/services", services) },
  {
    label: "Journal",
    href: "/journal",
    items: journalCategories.map(({ label, slug }) => ({ label, href: `/journal/category/${slug}` })),
  },
];
