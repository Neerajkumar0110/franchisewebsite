import { Link } from 'react-router-dom';
import { Seo, Reveal } from '../components/ui';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" path="/404" description="The page you were looking for does not exist." noindex />
      <section className="hero" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
        <div className="glow" aria-hidden="true" style={{ background: 'radial-gradient(700px 360px at 50% 30%, rgba(91,140,255,.18), transparent 65%)' }} />
        <div className="container stack center gap-20" style={{ position: 'relative', textAlign: 'center' }}>
          <Reveal><p className="nf-code" aria-hidden="true">404</p></Reveal>
          <Reveal delay={0.05}><h1 className="h2">This page does not exist</h1></Reveal>
          <Reveal delay={0.1}><p className="lead" style={{ maxWidth: 520, marginInline: 'auto' }}>The link may be old or mistyped. Here is where you can go instead.</p></Reveal>
          <Reveal delay={0.15} className="row gap-12" style={{ justifyContent: 'center' }}>
            <Link to="/" className="btn btn-primary btn-lg">Go to the home page</Link>
            <Link to="/clc-one" className="btn btn-ghost btn-lg">CLC One</Link>
            <Link to="/franchisex" className="btn btn-ghost btn-ghost-teal btn-lg">FranchiseX</Link>
            <Link to="/contact" className="btn btn-text btn-lg">Contact us</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
