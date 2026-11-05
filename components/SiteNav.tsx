import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/cohorts/demo", label: "Cohort" },
  { href: "/s", label: "Student" },
  { href: "/admin", label: "Admin" },
  { href: "/c", label: "Company" },
];

export function SiteNav() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="text-sm font-semibold text-zinc-900">
          Verity
        </Link>
        <nav className="flex flex-wrap gap-3 text-sm text-zinc-600">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-zinc-900">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="text-zinc-500">Demo:</span>
          <Link href="/s" className="rounded border border-zinc-300 px-2 py-1 hover:bg-zinc-50">
            Student
          </Link>
          <Link href="/admin" className="rounded border border-zinc-300 px-2 py-1 hover:bg-zinc-50">
            Admin
          </Link>
          <Link href="/c" className="rounded border border-zinc-300 px-2 py-1 hover:bg-zinc-50">
            Company
          </Link>
        </div>
      </div>
    </header>
  );
}
