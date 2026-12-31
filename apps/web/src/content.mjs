import { home } from './views/home.mjs';
import {
  brand, button, detailsList, links, mark, notice, pageIntro,
  repository, resourceLinks, section,
} from './views/components.mjs';
import { opticalDiagram, verificationSteps } from './views/graphics.mjs';

export { brand, links, mark };

const sourceLinks = resourceLinks([
  ['Source repository', repository],
  ['Architecture and threat model', `${repository}/tree/main/docs`],
  ['Discuss the design', `${repository}/issues`],
]);

export const pages = {
  '/': home,

  '/how-it-works/': {
    title: 'How it works',
    description: 'The planned private optical verification protocol.',
    body: pageIntro('How Noverlap works', 'Two devices compare passwords without exchanging the passwords themselves or establishing a network connection.')
      + `<section class="wrap section optical-section">${opticalDiagram()}${verificationSteps()}</section>`
      + section('The optical protocol', detailsList([
        ['Optical transport', 'QR codes carry cryptographic messages between screens and cameras. No network connection between devices is intended during the comparison.'],
        ['Private comparison', 'The proposed protocol must prevent either device from learning raw passwords or reusable password verifiers. QR codes alone do not provide this guarantee.'],
        ['Minimal result', 'Only a limited verification outcome should be reported to the enterprise service. Password inputs should not be retained.'],
      ]))
      + section('What a verification can prove', '<p>Browser mode depends on good-faith submission. It cannot prove that the corporate input is the actual OS login or that all personal passwords were disclosed. Native verification and similarity detection require further engineering and review.</p>')
      + section('Try the browser preview', button('Open demo', '/demo/')),
  },

  '/security/': {
    title: 'Trust center',
    description: 'Security requirements, disclosure and frequently asked questions.',
    body: pageIntro('Trust center', 'Noverlap is designed to protect both sides of the password boundary. Do not take that on faith; inspect the code.')
      + `<section class="wrap section">${notice('Development preview. Do not enter real passwords.', 'The production cryptographic protocol, credential handling and device verification have not yet been independently validated. This website does not collect credentials.')}${sourceLinks}</section>`
      + section('Security FAQs', `<div class="faq">
        ${[
          ['Can my employer see my personal passwords?', 'The design requires personal passwords to stay on the personal device. The planned enterprise service receives limited verification status, not passwords.'],
          ['Does Noverlap store passwords?', 'The protocol must use ephemeral input without persistent password storage. Secure disposal and client integrity are still to be validated.'],
          ['Does it connect my phone to my work device?', 'The planned comparison uses optical QR messages, not a network connection between devices. A browser may need an initial download; enterprise reporting is separate.'],
          ['Can it prove I submitted every password?', 'No. The browser workflow relies on good-faith submission and only compares the values provided.'],
          ['Is the code open source?', 'Yes. The project is Apache 2.0 licensed. The protocol and management implementation are under development and will be available for public review.'],
          ['Has the cryptography been audited?', 'No independent audit of the production protocol has been completed yet.'],
        ].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
      </div>`),
  },

  '/research/': {
    title: 'Research',
    description: 'Proposed research into password overlap and remediation.',
    body: pageIntro('Personal–corporate password overlap', 'We intend to measure the proportion of corporate device logins that duplicate or derive from personal passwords, and how that changes after Noverlap verification.')
      + `<section class="wrap study-summary">
        <article><h2>Baseline</h2><strong>Pending</strong><p>No published or peer-reviewed findings yet.</p></article>
        <article><h2>Target</h2><strong class="green">&lt;1%</strong><p>Personal–corporate overlap percentage (PCOP). An unvalidated research target.</p></article>
      </section>`
      + section('Study design', detailsList([
        ['Baseline prevalence', 'Measure self-reported reuse and detected overlap among consenting participants.'],
        ['Participation', 'Measure completion and refusal rates without collecting credentials.'],
        ['Remediation', 'Compare detected overlap before and after remediation, with a control group where feasible.'],
        ['Persistence', 'Measure follow-up outcomes and report uncertainty, attrition and selection bias.'],
      ]))
      + section('Research integrity', '<p>A passed comparison is not proof that all personal passwords were submitted. We will publish methods, aggregate findings and limitations when the research is conducted.</p>'),
  },

  '/enterprise/': {
    title: 'Enterprise',
    description: 'Proposed self-service enterprise rollout and management.',
    body: pageIntro('Deploy Noverlap across your fleet', 'A planned self-service rollout for corporate devices, from enrollment through verification and compliance.')
      + section('Deployment', detailsList([
        ['MDM', 'Planned signed packages and managed configuration for major MDM platforms, including Jamf and Intune as initial targets.'],
        ['SSO', 'Planned organization authentication and identity-provider integrations.'],
        ['Browser enrollment', 'Planned enrollment links for organizations without MDM. Browser results rely on self-attestation.'],
      ]))
      + section('Management', detailsList([
        ['Policy enforcement', 'Verification requirements, reminders and remediation policies.'],
        ['Device inventory', 'Enrollment and verification status by device.'],
        ['Compliance and reporting', 'Dashboards and reports with limited outcome data; never personal passwords.'],
      ]))
      + section('Pricing', '<p>Planned managed service: $1 per device, per year. 30-day free trial. Cancel anytime.</p>' + button('View pricing', '/pricing/')),
  },

  '/pricing/': {
    title: 'Pricing',
    description: 'Planned managed-service pricing.',
    body: pageIntro('One price.', 'The planned managed service includes rollout, policy enforcement, dashboards and compliance reporting.')
      + `<section class="wrap section pricing-detail">
        <div class="price-amount"><strong>$1</strong><span>per device, per year</span></div>
        <p>30-day free trial. Cancel anytime.</p>
        <p class="minor">Not available for purchase yet.</p>
        ${button('Enterprise overview', '/enterprise/')}
        <hr>
        <h2>Self-hosting</h2>
        <p>The source is Apache 2.0 licensed. Run it on your own infrastructure as components become available.</p>
        <a class="text-link" href="${repository}">View open-source code</a>
      </section>`,
  },

  '/demo/': {
    title: 'Browser demo',
    description: 'Illustrated preview of the future synthetic-only browser alpha.',
    body: pageIntro('Try Noverlap in your browser', 'No download needed. The first browser alpha will use synthetic test passwords only.')
      + `<section class="wrap section">${notice('Illustrated preview only', 'The interactive comparison is not implemented. Do not enter real passwords; this page has no credential inputs or camera access.')}${opticalDiagram()}${verificationSteps()}</section>`
      + section('Follow development', button('View source', repository)),
  },

  '/login/': {
    title: 'Enterprise login',
    description: 'Enterprise authentication is planned.',
    body: pageIntro('Log in to Noverlap', 'Enterprise accounts and authentication are not available yet.')
      + section('Explore the preview', '<p>No account or credentials are required.</p>' + button('Open demo', '/demo/')),
  },

  '/signup/': {
    title: 'Get started',
    description: 'Organization enrollment is planned.',
    body: pageIntro('Get started with Noverlap', 'Self-service enterprise enrollment and the 30-day trial are planned. No account or payment details are collected today.')
      + section('Learn about enterprise rollout', button('Enterprise overview', '/enterprise/')),
  },
};
