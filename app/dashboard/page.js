
"use client";

import { useState } from "react";
import SiteHeader from "@/components/SiteHeader";

export default function DashboardPage() {
  const [form, setForm] = useState({
    niche: "Creator",
    audience: "Creators and personal brands",
    tone: "Direct",
    goal: "More Reach",
    offer: "Coaching",
    cta: "Comment PLAN for the full strategy"
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState(
    "Enter your niche, audience and goal to generate a complete content concept for your next video."
  );

  async function handleGenerate(e) {
    e.preventDefault();
    setLoading(true);
    setOutput("Generating...");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      setOutput(data.output || data.error || "No output received.");
    } catch {
      setOutput("Generation failed. Check your route, API key or network connection.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container">
      <SiteHeader />

      <section className="grid-2">
        <article className="glass card">
          <div className="section-title">
            <div>
              <span className="pill">AI Content Generator</span>
              <h2>Generate your next winning content angle</h2>
            </div>
          </div>

          <p>
            Enter your niche, audience and content goal. Viral Radar will create
            a viral hook, emotional trigger, story structure, shot list,
            caption, CTA and repurpose angle for your next post.
          </p>

          <form className="form" onSubmit={handleGenerate}>
            <select className="select" value={form.niche} onChange={(e) => setForm({ ...form, niche: e.target.value })}>
              <option>Creator</option>
              <option>Fitness</option>
              <option>Business</option>
              <option>Dating</option>
              <option>Motivation</option>
            </select>

            <input className="input" value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value })} placeholder="Target audience" />

            <select className="select" value={form.tone} onChange={(e) => setForm({ ...form, tone: e.target.value })}>
              <option>Direct</option>
              <option>Educational</option>
              <option>Luxury</option>
              <option>Bold</option>
              <option>Motivational</option>
            </select>

            <select className="select" value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })}>
              <option>More Reach</option>
              <option>More Saves</option>
              <option>More Follower</option>
              <option>More Comments</option>
              <option>More Sales</option>
            </select>

            <input className="input" value={form.offer} onChange={(e) => setForm({ ...form, offer: e.target.value })} placeholder="Offer" />
            <input className="input" value={form.cta} onChange={(e) => setForm({ ...form, cta: e.target.value })} placeholder="Call to action" />

            <button className="btn primary" type="submit" disabled={loading}>
              {loading ? "Generating..." : "Generate Content"}
            </button>
          </form>
        </article>

        <article className="glass card">
          <div className="section-title">
            <div>
              <span className="pill">Output</span>
              <h2>Generated content concept</h2>
            </div>
          </div>
          <div className="output">{output}</div>
        </article>
      </section>
    </main>
  );
}
