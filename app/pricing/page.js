
"use client";

import SiteHeader from "@/components/SiteHeader";

async function startCheckout(plan) {
  const res = await fetch("/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ plan })
  });
  const data = await res.json();

  if (data.url) {
    window.location.href = data.url;
    return;
  }

  alert(data.error || "Checkout could not be started.");
}

export default function PricingPage() {
  return (
    <main className="container">
      <SiteHeader />

      <section className="pricing-grid">
        <article className="glass price-card">
          <span className="pill">Starter</span>
          <h3>9 €<small>/month</small></h3>
          <p>
            Perfect for creators who want to test the platform and generate
            ideas without committing to a full workflow yet.
          </p>
          <ul className="clean">
            <li>Hook Generator</li>
            <li>Content Idea Engine</li>
            <li>50 generations per month</li>
          </ul>
          <button className="btn">Starter Plan</button>
        </article>

        <article className="glass price-card featured">
          <span className="pill">Pro</span>
          <h3>19 €<small>/month</small></h3>
          <p>
            Built for creators who publish consistently and want a faster,
            smarter system for short-form content creation.
          </p>
          <ul className="clean">
            <li>Unlimited generations</li>
            <li>Full content engine</li>
            <li>Creator dashboard</li>
            <li>Priority AI processing</li>
          </ul>
          <button className="btn primary" onClick={() => startCheckout("pro")}>Start Pro</button>
        </article>

        <article className="glass price-card">
          <span className="pill">Studio</span>
          <h3>39 €<small>/month</small></h3>
          <p>
            For agencies, teams and professional creators managing multiple
            brands, campaigns or client workflows.
          </p>
          <ul className="clean">
            <li>Unlimited AI generation</li>
            <li>Team workspace</li>
            <li>Trend radar access</li>
            <li>Advanced export tools</li>
          </ul>
          <button className="btn" onClick={() => startCheckout("studio")}>Start Studio</button>
        </article>
      </section>
    </main>
  );
}
