import Link from "next/link";
import { site } from "@/content/site";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: site.resumeUrl, label: "Resume" },
  { href: "#contact", label: "Contact" },
] as const;

export default function Header() {
  return (
    <header className="border-b border-line">
      <div className="content-wrap flex flex-wrap items-center justify-between gap-4 py-6">
        <Link href="#" className="focus-ring text-lg font-semibold text-ink">
          {site.name}
        </Link>
        <nav aria-label="Primary">
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {nav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="focus-ring text-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}