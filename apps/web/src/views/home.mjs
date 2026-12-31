import { button, repository, resourceLinks } from './components.mjs';
import { overlapDiagram, opticalDiagram, verificationSteps } from './graphics.mjs';

export const home = {
  title: 'Verify personal and corporate password separation',
  description: 'Noverlap is a security utility that verifies personal passwords and corporate device logins have no overlap.',
  body: `
    <section class="wrap hero">
      <div class="hero-copy">
        <h1>Keep personal passwords out of corporate device logins.</h1>
        <p class="lead">Noverlap is a security utility that verifies personal passwords and corporate device logins have no overlap.</p>
        <p class="hero-privacy">Offline optical verification. Passwords never leave either device.</p>
        <div class="hero-actions">
          ${button('Demo Noverlap', '/demo/')}
          <span>In your browser. No download.</span>
        </div>
        <p class="preview-note">Development preview. Demo uses illustrations only.</p>
      </div>
      ${overlapDiagram()}
    </section>

    <section class="wrap evidence" aria-label="The problem and solution">
      <article>
        <h2>The problem</h2>
        <p>A personal password reused or slightly modified for a corporate login creates a shared attack surface. One compromised password can expose both personal accounts and the corporate network.</p>
        <a class="text-link" href="/research/">Review our research plan</a>
        <p class="minor">Baseline PCOP study pending; no peer-reviewed findings yet.</p>
      </article>
      <article class="solution">
        <h2>The solution</h2>
        <div class="target"><strong>&lt;1%</strong><span>PCOP target*</span></div>
        <p>Verify that the work login is not a duplicate or close derivation of submitted personal passwords.</p>
        <p class="minor">*Personal–corporate overlap percentage. Research target, not a measured result.</p>
      </article>
    </section>

    <section class="wrap privacy-summary">
      <h2>Passwords never leave either device.</h2>
      <p>Designed to take less than a minute, using optical cryptography. No network connection between devices. No password storage, saving, or sharing.</p>
      <p><a class="text-link" href="${repository}">Noverlap code</a> is 100% open source, so you can verify the implementation.</p>
      <p class="minor">Protocol design requirements; independent verification is pending.</p>
    </section>

    <section class="wrap procurement" aria-label="Enterprise deployment and pricing">
      <article>
        <h2>Enterprise rollout</h2>
        <p>Planned self-service rollout through major MDM, SSO and deployment integrations. Includes policy and compliance tools, dashboards, and device management.</p>
        <a class="text-link" href="/enterprise/">Enterprise management</a>
      </article>
      <article class="price-summary">
        <h2>Pricing</h2>
        <div class="price-amount"><strong>$1</strong><span>per device, per year</span></div>
        <p>30-day free trial. Cancel anytime.</p>
        <p class="minor">Planned managed-service offering.</p>
      </article>
    </section>

    <section class="wrap demo-callout">
      <div><h2>Demo Noverlap right now.</h2><p>Directly from your browser. No download needed.</p></div>
      ${button('Open browser demo', '/demo/')}
    </section>

    <section class="wrap section optical-section" id="how-it-works">
      <div class="section-heading">
        <h2>How it works</h2>
        <p>Scan. Compare. Verify.</p>
      </div>
      ${opticalDiagram()}
      ${verificationSteps()}
    </section>

    <section class="wrap section founder">
      <div class="section-heading"><h2>A message from our founder</h2><p>Eli Grady, founder of Noverlap</p></div>
      <div class="founder-video" role="group" aria-label="Founder video will be added when recorded">
        <p>Founder walkthrough — recording pending.</p>
      </div>
    </section>

    <section class="wrap resources section">
      <h2>Learn more</h2>
      ${resourceLinks([
        ['Research study and methodology', '/research/'],
        ['Open-source codebase', repository],
        ['Optical cryptography and verification', '/how-it-works/'],
        ['Enterprise management and rollout', '/enterprise/'],
        ['Trust center and security FAQs', '/security/'],
      ])}
    </section>
  `,
};
