import { portfolio } from "./portfolio";

// Pages in the top menu and footer. Portfolio hides itself while it is empty.
export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/moments", label: "Moments" },
  { href: "/cv", label: "CV & Resume" },
  { href: "/contact", label: "Contact" },
].filter((link) => link.href !== "/portfolio" || portfolio.length > 0);
