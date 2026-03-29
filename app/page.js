
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export default function HomePage() {
  return (
    <main className="container">
      <SiteHeader />

      <section className="glass hero">
        <div>
          <span className="pill">AI Content Engine</span>
          <h1>Create Viral Content in Seconds</h1>
          <p>
            AI-powered tools that generate high-performing hooks, scripts and
            content ideas for TikTok, Instagram and YouTube. Built for creators,
            coaches and personal brands who want faster output and better
            content systems.
          </p>
          <div className="button-row">
            <Link className="btn primary" href="/dashboard">Start Creating</Link>
            <Link className="btn" href="/pricing">View Pricing</Link>
          </div>
        </div>

        <div className="glass metric-card">
          <span className="pill">Built for modern creators</span>
          <h3>Turn one idea into a complete content system</h3>
          <p>
            Viral Radar helps you move from random posting to structured growth.
            Generate hooks, story structures, captions and calls-to-action in one
            place, then turn the same idea into multiple content assets.
          </p>
          <ul className="clean">
            <li>Hooks for TikTok, Reels and Shorts</li>
            <li>Video concepts with clear story structure</li>
            <li>Content planning built for consistency</li>
            <li>Designed for creators, coaches and digital brands</li>
          </ul>
        </div>
      </section>

      <section className="metric-grid">
        <article className="glass metric-card">
          <span className="pill">AI Hook Generator</span>
          <h3>Stop the scroll faster</h3>
          <p>
            Generate scroll-stopping hooks optimized for short-form content.
            Built to create curiosity, tension and stronger viewer retention in
            the first seconds.
          </p>
        </article>

        <article className="glass metric-card">
          <span className="pill">Content Idea Engine</span>
          <h3>Go from topic to full concept</h3>
          <p>
            Turn a simple input into a complete short-form content concept with
            hook, emotional trigger, story arc, shot list, caption and CTA.
          </p>
        </article>

        <article className="glass metric-card">
          <span className="pill">Creator Dashboard</span>
          <h3>Build a real content pipeline</h3>
          <p>
            Save your best ideas, organize future posts and build repeatable
            content systems instead of starting from zero every day.
          </p>
        </article>
      </section>

      <p className="footer">
        Viral Radar is an AI-powered content intelligence platform designed to help
        creators build high-performing social content faster.
      </p>
    </main>
  );
}
