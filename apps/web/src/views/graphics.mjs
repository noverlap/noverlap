// Original diagram geometry. No stock imagery, network assets, or working QR codes.
// The red lens is the exact intersection of two equal circles.
export function overlapDiagram() {
  return `<figure class="overlap-figure" aria-label="Password overlap connects personal accounts to corporate logins. Noverlap is designed to keep them separate.">
    <div class="overlap-panel">
      <div class="overlap-caption"><span>The risk</span><span class="diagram-status risk"><i></i> Overlap</span></div>
      <svg class="venn" viewBox="0 0 400 146" role="img" aria-label="Two overlapping green circles with a red intersection">
        <defs><clipPath id="overlap-left"><circle cx="158" cy="73" r="63"/></clipPath></defs>
        <circle cx="158" cy="73" r="63" fill="#b9e4c2"/>
        <circle cx="242" cy="73" r="63" fill="#b9e4c2"/>
        <circle cx="242" cy="73" r="63" fill="#df5257" clip-path="url(#overlap-left)"/>
        <text x="132" y="69" text-anchor="middle" class="venn-label"><tspan x="132">Personal</tspan><tspan x="132" dy="17">passwords</tspan></text>
        <text x="268" y="69" text-anchor="middle" class="venn-label"><tspan x="268">Work</tspan><tspan x="268" dy="17">login</tspan></text>
      </svg>
    </div>
    <div class="overlap-divider" aria-hidden="true"><span>↓</span></div>
    <div class="overlap-panel">
      <div class="overlap-caption"><span>With Noverlap</span><span class="diagram-status safe"><i></i> No overlap</span></div>
      <svg class="venn" viewBox="0 0 400 146" role="img" aria-label="Two separate green circles">
        <circle cx="131" cy="73" r="63" fill="#b9e4c2"/>
        <circle cx="269" cy="73" r="63" fill="#b9e4c2"/>
        <text x="131" y="69" text-anchor="middle" class="venn-label"><tspan x="131">Personal</tspan><tspan x="131" dy="17">passwords</tspan></text>
        <text x="269" y="69" text-anchor="middle" class="venn-label"><tspan x="269">Work</tspan><tspan x="269" dy="17">login</tspan></text>
      </svg>
    </div>
  </figure>`;
}

// A deliberately non-scannable abstract QR illustration.
const code = `<svg class="optical-code" viewBox="0 0 64 64" aria-hidden="true">
  <g fill="none" stroke="currentColor" stroke-width="4"><path d="M3 3h20v20H3zM41 3h20v20H41zM3 41h20v20H3z"/></g>
  <path fill="currentColor" d="M9 9h8v8H9zM47 9h8v8h-8zM9 47h8v8H9zM31 3h5v14h-5zM27 25h8v8h-8zM39 30h8v8h-8zM52 29h9v8h-9zM29 42h7v8h-7zM39 48h13v13H39zM57 50h4v11h-4zM27 57h8v4h-8z"/>
</svg>`;

export function opticalDiagram() {
  return `<figure class="optical-figure" aria-label="Corporate laptop and personal phone exchange cryptographic messages using optical codes; passwords are intended to remain on each device.">
    <div class="device laptop-device">
      <div class="laptop-screen">
        <span class="device-title">Corporate device</span>
        <div class="device-password"><span>Login password</span><b>••••••••</b></div>
        ${code}
      </div>
      <div class="laptop-base"></div>
      <p class="device-caption">Corporate password stays here.</p>
    </div>
    <div class="optical-channel">
      <span class="optical-arrow" aria-hidden="true">⟷</span>
      <strong>Optical only</strong>
      <span>No network connection</span>
    </div>
    <div class="device phone-device">
      <div class="phone-screen">
        <span class="device-title">Personal phone</span>
        <div class="device-password"><span>Personal passwords</span><b>••••••••</b><b>••••••••</b></div>
        ${code}
      </div>
      <p class="device-caption">Personal passwords stay here.</p>
    </div>
  </figure>`;
}

export function verificationSteps() {
  return `<ol class="verification-steps">
    <li><strong>Scan</strong><p>Scan the QR code on your corporate device with your personal phone.</p></li>
    <li><strong>Compare</strong><p>Enter your personal passwords on your phone. Scan again to complete the optical exchange.</p></li>
    <li><strong>Verify</strong><p>Receive a pass or conflict result. Change the work password if it overlaps.</p></li>
  </ol>`;
}
