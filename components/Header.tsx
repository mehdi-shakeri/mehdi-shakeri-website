import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";

const navigationItems = [
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Projects",
    href: "/projects",
  },
  {
    label: "Publications",
    href: "/publications",
  },
  {
    label: "Teaching & Consulting",
    href: "/teaching",
  },
  {
    label: "Conferences & Events",
    href: "/events",
  },
  {
    label: "CV",
    href: "/cv",
  },
  {
    label: "Work With Me",
    href: "/join",
  },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-container">
        <Link className="site-brand" href="/" aria-label="Mehdi Shakeri home">
          <span className="brand-text">
            <span className="brand-name">Mehdi Shakeri</span>
            <span className="brand-fields">
              Robotics • AI • Haptics • Dynamics &amp; Control
            </span>
          </span>
        </Link>

        <nav className="desktop-navigation" aria-label="Main navigation">
          {navigationItems.map((item) => (
            <Link key={item.href} className="navigation-link" href={item.href}>
              {item.label}
            </Link>
          ))}

          <Link className="header-meeting-button" href="/students">
            Student
          </Link>

          <Link className="navigation-link" href="/contact">
            Contact
          </Link>
        </nav>

        <MobileMenu
          items={[
            { label: "Student", href: "/students" },
            ...navigationItems,
            { label: "Contact", href: "/contact" },
          ]}
        />
      </div>
    </header>
  );
}
