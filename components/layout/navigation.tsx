export interface NavItem {
  name: string;
  href: string;
  id: string;
}

export const navItems: NavItem[] = [
  { name: "Home", href: "/#home", id: "home" },
  { name: "About", href: "/#about", id: "about" },
  { name: "Experience", href: "/#experience", id: "experience" },
  { name: "Projects", href: "/#projects", id: "projects" },
  { name: "Lab", href: "/#engineering-lab", id: "engineering-lab" },
  { name: "Skills", href: "/#skills", id: "skills" },
  { name: "Contact", href: "/#contact", id: "contact" },
];
