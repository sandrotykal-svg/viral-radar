
import SiteHeader from "@/components/SiteHeader";

export default function LoginPage() {
  return (
    <main className="container">
      <SiteHeader />

      <section className="login-grid">
        <article className="glass card">
          <span className="pill">Welcome back</span>
          <h2>Sign in to your workspace</h2>
          <p>
            Access your content system, saved ideas and generation history in one
            place. The UI is ready. Real authentication can be connected through
            Supabase in the next step.
          </p>
          <div className="login-points">
            <div><strong>1</strong><span>Clean onboarding into the product</span></div>
            <div><strong>2</strong><span>Clear upgrade path for paid plans</span></div>
            <div><strong>3</strong><span>Foundation for real account flows</span></div>
          </div>
        </article>

        <article className="glass card">
          <form className="form">
            <input className="input" type="email" placeholder="you@brand.com" />
            <input className="input" type="password" placeholder="Password" />
            <button className="btn primary" type="button">Sign In</button>
            <button className="btn" type="button">Continue with Google</button>
          </form>
        </article>
      </section>
    </main>
  );
}
