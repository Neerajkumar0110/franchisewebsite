import { Seo, Reveal, CtaBand } from '../components/ui';
import Gallery from '../components/Gallery';

export default function Screenshots() {
  return (
    <>
      <Seo title="Product Screenshots" path="/screenshots" description="Real screens from CLC One and FranchiseX, captured from the live products: websites, forms and sign-in screens." />
      <section className="hero" style={{ paddingBottom: 32 }}>
        <div className="glow" aria-hidden="true" style={{ background: 'radial-gradient(800px 380px at 50% 0%, rgba(91,140,255,.16), transparent 65%)' }} />
        <div className="container stack center gap-16" style={{ position: 'relative', textAlign: 'center' }}>
          <Reveal><p className="eyebrow">Product screenshots</p></Reveal>
          <Reveal delay={0.05}><h1 className="h1 h1-sm">The real screens, as they run today</h1></Reveal>
          <Reveal delay={0.1}>
            <p className="lead" style={{ maxWidth: 640, marginInline: 'auto' }}>Every image here is a capture of the live product. Filter by product or screen type, and click any screen to see it full size.</p>
          </Reveal>
        </div>
      </section>
      <section className="section solutions-gallery" style={{ paddingTop: 16 }}>
        <div className="container stack gap-24">
          <Gallery />
          <p className="small" style={{ textAlign: 'center', margin: 0 }}>
            Signed-in screens — dashboards, referral tracking, fees and reports — hold real customer data, so they are shown on request in a walkthrough.
          </p>
        </div>
      </section>
      <CtaBand title="Want to see the signed-in product?" text="Book a walkthrough and we will show you the dashboards, referral tracking and reports with sample data." to="/contact?interest=Both" label="Book a walkthrough" />
    </>
  );
}
