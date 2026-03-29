
import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="glass topbar">
      <div className="brand">
        <div className="brand-mark">VR</div>
        <span>Viral Radar</span>
      </div>
      <nav className="nav">
        <Link href="/">Home</Link>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/pricing">Pricing</Link>
        <Link href="/login">Login</Link>
      </nav>
    </header>
  );
}
