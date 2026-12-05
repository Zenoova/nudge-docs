/** What the site says about itself, in one place. */
export const site = {
  name: "Nudge",
  title: "Nudge, the smart alarm for Apple Watch",
  /** The App Store listing still uses `nudge.gumbraise.com`, which redirects here. */
  url: "https://nudge.zenoova.com",
  company: { name: "Zenoova", url: "https://zenoova.com" },
  /** The id of this project in the list of the Zenoova projects. */
  projectId: "nudge",
  /** That list, shared by the sites of Zenoova and read by the browser: https://github.com/Zenoova/zenoova */
  projectsUrl: process.env.NEXT_PUBLIC_PROJECTS_URL ?? "https://zenoova.github.io/zenoova/database/projects.json",
} as const;

export const nav = [
  { label: "Support", href: "/support/" },
  { label: "Privacy", href: "/privacy-policy/" },
  { label: "Terms", href: "/user-policy/" },
] as const;
