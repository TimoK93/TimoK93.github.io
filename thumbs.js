/* ==========================================================================
   Unified Scientific Schematic Thumbnails (11 Papers)
   Style: 240x150 editorial technical diagrams adapting to Light & Dark theme
   ========================================================================== */

const THUMB_WRAP = (id, inner) => `
<svg class="pub-thumb-svg" viewBox="0 0 240 150" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="grid-${id}" width="16" height="16" patternUnits="userSpaceOnUse">
      <path d="M 16 0 L 0 0 0 16" fill="none" stroke="var(--border)" stroke-width="0.6" opacity="0.55"/>
    </pattern>
  </defs>
  <rect width="240" height="150" fill="var(--surface-subtle)"/>
  <rect width="240" height="150" fill="url(#grid-${id})"/>
  <path d="M10 18 V10 H18 M230 18 V10 H222 M10 132 V140 H18 M230 132 V140 H222" fill="none" stroke="var(--border-strong)" stroke-width="1"/>
  ${inner}
</svg>`;

const PAPER_THUMBS = {
  /* 1. MonoQPM (TMLR 2026) — Splitting features into monosemantic concepts */
  monoqpm2026: THUMB_WRAP("monoqpm", `
    <!-- Entangled feature column -->
    <rect x="24" y="34" width="22" height="82" rx="5" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.5"/>
    <rect x="29" y="42" width="12" height="12" rx="2" fill="var(--accent)" opacity="0.45"/>
    <rect x="29" y="59" width="12" height="12" rx="2" fill="var(--amber)" opacity="0.55"/>
    <rect x="29" y="76" width="12" height="12" rx="2" fill="var(--accent)" opacity="0.75"/>
    <rect x="29" y="93" width="12" height="12" rx="2" fill="var(--muted)" opacity="0.35"/>

    <!-- Split curves into separated concept pills -->
    <path d="M46 48 C72 48, 76 32, 102 32" fill="none" stroke="var(--accent)" stroke-width="1.6"/>
    <path d="M46 65 C74 65, 76 60, 102 60" fill="none" stroke="var(--amber)" stroke-width="1.6"/>
    <path d="M46 82 C74 82, 76 88, 102 88" fill="none" stroke="var(--accent)" stroke-width="1.6"/>
    <path d="M46 99 C72 99, 76 116, 102 116" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="3 3"/>

    <!-- Monosemantic concept nodes -->
    <rect x="102" y="23" width="44" height="18" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4"/>
    <rect x="102" y="51" width="44" height="18" rx="9" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.4"/>
    <rect x="102" y="79" width="44" height="18" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4"/>
    <rect x="102" y="107" width="44" height="18" rx="9" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.2"/>
    <text x="124" y="35" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--accent)">c₁</text>
    <text x="124" y="63" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--amber)">c₂</text>
    <text x="124" y="91" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--accent)">c₃</text>
    <text x="124" y="119" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--muted)">c₄</text>

    <!-- Sparse projection to class output -->
    <path d="M146 32 L188 60 M146 60 L188 60 M146 88 L188 94" fill="none" stroke="var(--ink-2)" stroke-width="1.4" opacity="0.75"/>
    <circle cx="196" cy="60" r="10" fill="var(--accent)" opacity="0.18"/>
    <circle cx="196" cy="60" r="5" fill="var(--accent)"/>
    <circle cx="196" cy="94" r="5" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.5"/>
    <text x="35" y="132" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--muted)">feat</text>
    <text x="196" y="132" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--muted)">ŷ</text>
  `),

  /* 2. CHiQPM (NeurIPS 2025) — Calibrated hierarchical interpretable tree */
  chiqpm2025: THUMB_WRAP("chiqpm", `
    <!-- Hierarchy links -->
    <path d="M90 30 L52 66 M90 30 L128 66" fill="none" stroke="var(--border-strong)" stroke-width="1.5"/>
    <path d="M90 30 L128 66" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
    <path d="M52 66 L32 106 M52 66 L72 106" fill="none" stroke="var(--border-strong)" stroke-width="1.3"/>
    <path d="M128 66 L108 106 M128 66 L148 106" fill="none" stroke="var(--border-strong)" stroke-width="1.3"/>
    <path d="M128 66 L148 106" fill="none" stroke="var(--accent)" stroke-width="1.8"/>

    <!-- Tree nodes -->
    <circle cx="90" cy="30" r="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
    <circle cx="52" cy="66" r="7" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.4"/>
    <circle cx="128" cy="66" r="7.5" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
    <circle cx="32" cy="106" r="5.5" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.3"/>
    <circle cx="72" cy="106" r="5.5" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.3"/>
    <circle cx="108" cy="106" r="5.5" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.3"/>
    <circle cx="148" cy="106" r="10" fill="var(--amber)" opacity="0.2"/>
    <circle cx="148" cy="106" r="5.5" fill="var(--amber)"/>

    <!-- Calibration plot on right -->
    <line x1="176" y1="112" x2="220" y2="112" stroke="var(--border-strong)" stroke-width="1.2"/>
    <line x1="176" y1="112" x2="176" y2="38" stroke="var(--border-strong)" stroke-width="1.2"/>
    <line x1="176" y1="112" x2="218" y2="42" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/>
    <polyline points="176,110 187,94 198,74 209,57 218,43" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
    <circle cx="198" cy="74" r="2.6" fill="var(--amber)"/>
    <circle cx="218" cy="43" r="2.6" fill="var(--accent)"/>
    <text x="198" y="130" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--muted)">cal. ECE↓</text>
    <text x="90" y="130" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--muted)">hierarchy</text>
  `),

  /* 3. UncertainSAM (ICML 2025) — Mask + calibrated boundary uncertainty halo */
  uncertainsam2025: THUMB_WRAP("usam", `
    <!-- Outer uncertainty halo -->
    <path d="M56 76 C54 42, 92 26, 128 34 C166 42, 186 64, 178 96 C170 124, 126 128, 92 118 C64 110, 58 98, 56 76 Z"
          fill="var(--amber)" opacity="0.16" stroke="var(--amber)" stroke-width="1.4" stroke-dasharray="4 3"/>
    <!-- Mid uncertainty contour -->
    <path d="M68 76 C68 50, 98 38, 126 44 C154 50, 169 68, 163 92 C157 112, 122 116, 96 108 C76 102, 68 92, 68 76 Z"
          fill="var(--accent)" opacity="0.16" stroke="var(--accent)" stroke-width="1.6"/>
    <!-- Confident interior mask -->
    <path d="M82 77 C83 59, 105 51, 124 55 C143 59, 152 72, 148 88 C144 101, 120 103, 102 98 C88 94, 82 87, 82 77 Z"
          fill="var(--accent)" opacity="0.32"/>

    <!-- SAM point prompt crosshair -->
    <circle cx="116" cy="77" r="7" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.6"/>
    <path d="M116 73 V81 M112 77 H120" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round"/>

    <!-- Uncertainty callout -->
    <line x1="168" y1="54" x2="196" y2="38" stroke="var(--amber)" stroke-width="1.2"/>
    <circle cx="168" cy="54" r="2.5" fill="var(--amber)"/>
    <text x="200" y="40" font-family="var(--font-mono)" font-size="9" fill="var(--amber)">σ(x,y)</text>
    <text x="24" y="135" font-family="var(--font-mono)" font-size="8.5" fill="var(--muted)">SAM / SAM2</text>
    <text x="218" y="135" text-anchor="end" font-family="var(--font-mono)" font-size="8.5" fill="var(--accent)">post-hoc UQ</text>
  `),

  /* 4. BiologicalNeeds (IEEE TMI 2025) — Motion Gaussian densities (Fig. 1) + Mitosis MHT (Fig. 3) */
  biologicalneeds2025: THUMB_WRAP("bioneeds", `
    <!-- Left panel: Regressed motion densities (tight vs wide Gaussian covariance from T' shifts) -->
    <rect x="18" y="24" width="76" height="86" rx="7" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.3"/>
    <!-- Uncertain cell: wide covariance ellipse -->
    <ellipse cx="46" cy="54" rx="20" ry="15" fill="var(--amber)" opacity="0.18" stroke="var(--amber)" stroke-width="1.2" stroke-dasharray="3 2"/>
    <circle cx="46" cy="54" r="3.2" fill="var(--amber)"/>
    <!-- Certain cell: tight covariance ellipse -->
    <ellipse cx="66" cy="86" rx="8" ry="6.5" fill="var(--accent)" opacity="0.22" stroke="var(--accent)" stroke-width="1.3"/>
    <circle cx="66" cy="86" r="3" fill="var(--accent)"/>
    <text x="56" y="124" text-anchor="middle" font-family="var(--font-mono)" font-size="8" fill="var(--muted)">Σ(T' shifts)</text>

    <!-- Arrow into MHT -->
    <path d="M98 67 H114" stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M110 63 L115 67 L110 71" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Right panel: Mitosis-aware MHT (false early split h1 rejected vs valid split h2) -->
    <line x1="124" y1="74" x2="152" y2="42" stroke="var(--amber)" stroke-width="1.5" stroke-dasharray="3 3"/>
    <circle cx="152" cy="42" r="3.5" fill="var(--surface)" stroke="var(--amber)" stroke-width="1.4"/>

    <line x1="124" y1="74" x2="180" y2="74" stroke="var(--accent)" stroke-width="2"/>
    <line x1="180" y1="74" x2="216" y2="48" stroke="var(--accent)" stroke-width="2"/>
    <line x1="180" y1="74" x2="216" y2="98" stroke="var(--accent)" stroke-width="2"/>

    <circle cx="124" cy="74" r="4" fill="var(--accent)"/>
    <circle cx="152" cy="74" r="4" fill="var(--accent)"/>
    <circle cx="180" cy="74" r="8" fill="var(--accent)" opacity="0.18"/>
    <circle cx="180" cy="74" r="4.2" fill="var(--accent)"/>
    <circle cx="216" cy="48" r="4" fill="var(--accent)"/>
    <circle cx="216" cy="98" r="4" fill="var(--accent)"/>

    <text x="172" y="124" text-anchor="middle" font-family="var(--font-mono)" font-size="8" fill="var(--accent)">Mitosis MHT</text>
  `),

  /* 5. QPM (ICLR 2025) — Sparse discrete optimization matrix */
  qpm2025: THUMB_WRAP("qpm", `
    <!-- Sparse 5x4 binary assignment grid -->
    <g transform="translate(34,26)">
      ${[0,1,2,3].map(r => [0,1,2,3,4].map(c => {
        const active = (r===0 && c===1) || (r===1 && c===3) || (r===2 && c===0) || (r===2 && c===4) || (r===3 && c===2);
        const amber = (r===1 && c===3) || (r===2 && c===4);
        const fill = active ? (amber ? "var(--amber)" : "var(--accent)") : "var(--surface)";
        const op = active ? "0.85" : "1";
        return `<rect x="${c*22}" y="${r*22}" width="18" height="18" rx="4" fill="${fill}" opacity="${op}" stroke="var(--border-strong)" stroke-width="1"/>`;
      }).join("")).join("")}
    </g>

    <!-- Arrow to objective -->
    <path d="M152 70 H174" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M170 66 L176 70 L170 74" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>

    <rect x="180" y="48" width="42" height="44" rx="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.4"/>
    <text x="201" y="67" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent)">min</text>
    <text x="201" y="80" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--ink-2)">xᵀQx</text>
    <text x="89" y="132" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--muted)">W ∈ {0,1} sparse</text>
  `),

  /* 6. CHOTA (ECCVW 2024) — Higher-order cell lineage tracking metric */
  chota2024: THUMB_WRAP("chota", `
    <!-- Ground truth lineage (dashed) -->
    <path d="M28 74 H88 L142 40 H206 M88 74 L142 104 H206" fill="none" stroke="var(--muted)" stroke-width="1.8" stroke-dasharray="4 3"/>

    <!-- Predicted lineage (solid teal, slight offset) -->
    <path d="M28 70 H92 L144 36 H206 M92 70 L144 100 H206" fill="none" stroke="var(--accent)" stroke-width="2"/>

    <!-- Division match highlight -->
    <circle cx="90" cy="72" r="12" fill="var(--amber)" opacity="0.2"/>
    <circle cx="90" cy="72" r="4.5" fill="var(--amber)"/>

    <!-- Alignment nodes -->
    <circle cx="28" cy="72" r="3.8" fill="var(--accent)"/>
    <circle cx="143" cy="38" r="3.8" fill="var(--accent)"/>
    <circle cx="206" cy="38" r="3.8" fill="var(--accent)"/>
    <circle cx="143" cy="102" r="3.8" fill="var(--accent)"/>
    <circle cx="206" cy="102" r="3.8" fill="var(--accent)"/>

    <!-- Metric badge -->
    <rect x="136" y="60" width="76" height="22" rx="6" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.2"/>
    <text x="174" y="74" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--accent)">CHOTA(G,P)</text>
    <text x="28" y="134" font-family="var(--font-mono)" font-size="8.5" fill="var(--muted)">GT vs Pred</text>
    <text x="212" y="134" text-anchor="end" font-family="var(--font-mono)" font-size="8.5" fill="var(--muted)">py-ctcmetrics</text>
  `),

  /* 7. HyperSparse Neural Networks (ICCVW 2023) — 99% pruned sparse graph */
  hypersparse2023: THUMB_WRAP("hypersparse", `
    <!-- Pruned faded dense connections -->
    <g stroke="var(--border-strong)" stroke-width="0.9" opacity="0.45">
      <line x1="42" y1="36" x2="118" y2="30"/><line x1="42" y1="36" x2="118" y2="60"/>
      <line x1="42" y1="36" x2="118" y2="90"/><line x1="42" y1="70" x2="118" y2="30"/>
      <line x1="42" y1="70" x2="118" y2="90"/><line x1="42" y1="70" x2="118" y2="116"/>
      <line x1="42" y1="106" x2="118" y2="60"/><line x1="42" y1="106" x2="118" y2="116"/>
      <line x1="118" y1="30" x2="196" y2="52"/><line x1="118" y1="60" x2="196" y2="92"/>
      <line x1="118" y1="90" x2="196" y2="52"/><line x1="118" y1="116" x2="196" y2="92"/>
    </g>

    <!-- Surviving sparse active paths -->
    <line x1="42" y1="36" x2="118" y2="60" stroke="var(--accent)" stroke-width="2.1"/>
    <line x1="118" y1="60" x2="196" y2="52" stroke="var(--accent)" stroke-width="2.1"/>
    <line x1="42" y1="106" x2="118" y2="90" stroke="var(--amber)" stroke-width="2"/>
    <line x1="118" y1="90" x2="196" y2="92" stroke="var(--amber)" stroke-width="2"/>

    <!-- Layer nodes -->
    <circle cx="42" cy="36" r="5" fill="var(--accent)"/>
    <circle cx="42" cy="70" r="4.5" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.3"/>
    <circle cx="42" cy="106" r="5" fill="var(--amber)"/>

    <circle cx="118" cy="30" r="4.5" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.3"/>
    <circle cx="118" cy="60" r="5.5" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
    <circle cx="118" cy="90" r="5.5" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.8"/>
    <circle cx="118" cy="116" r="4.5" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.3"/>

    <circle cx="196" cy="52" r="5.5" fill="var(--accent)"/>
    <circle cx="196" cy="92" r="5.5" fill="var(--amber)"/>

    <text x="120" y="136" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--muted)">up to 99.8% sparsity</text>
  `),

  /* 8. Compensation Learning (CVPRW 2023) — Noisy boundary -> compensated segmentation */
  compensation2023: THUMB_WRAP("comp", `
    <!-- Left noisy segmentation map -->
    <g transform="translate(24,28)">
      <rect width="74" height="74" rx="8" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.4"/>
      <rect x="8" y="8" width="28" height="28" rx="3" fill="var(--accent)" opacity="0.55"/>
      <rect x="38" y="8" width="28" height="28" rx="3" fill="var(--accent)" opacity="0.22"/>
      <rect x="8" y="38" width="28" height="28" rx="3" fill="var(--accent)" opacity="0.55"/>
      <rect x="38" y="38" width="28" height="28" rx="3" fill="var(--accent)" opacity="0.22"/>
      <!-- Noisy mislabeled boundary pixels -->
      <rect x="32" y="18" width="10" height="10" rx="2" fill="var(--amber)"/>
      <rect x="30" y="46" width="12" height="10" rx="2" fill="var(--amber)"/>
      <rect x="18" y="32" width="9" height="9" rx="2" fill="var(--amber)" opacity="0.85"/>
    </g>

    <!-- Compensation operator -->
    <path d="M106 65 H132" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M128 60 L134 65 L128 70" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="119" y="54" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--amber)">+Δ</text>

    <!-- Right clean compensated segmentation map -->
    <g transform="translate(142,28)">
      <rect width="74" height="74" rx="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>
      <rect x="8" y="8" width="28" height="58" rx="4" fill="var(--accent)" opacity="0.72"/>
      <rect x="38" y="8" width="28" height="58" rx="4" fill="var(--accent)" opacity="0.20"/>
    </g>

    <text x="61" y="122" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--amber)">noisy labels</text>
    <text x="179" y="122" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--accent)">compensated</text>
  `),

  /* 9. ApLift (ICCV 2021) — Lifted Disjoint Paths bridging occlusion */
  aplift2021: THUMB_WRAP("aplift", `
    <!-- Occlusion band -->
    <rect x="106" y="22" width="28" height="96" rx="4" fill="var(--amber)" opacity="0.12" stroke="var(--amber)" stroke-width="1" stroke-dasharray="3 3"/>
    <text x="120" y="132" text-anchor="middle" font-family="var(--font-mono)" font-size="8" fill="var(--amber)">occl.</text>

    <!-- Base edges -->
    <line x1="34" y1="54" x2="80" y2="56" stroke="var(--accent)" stroke-width="2"/>
    <line x1="160" y1="54" x2="206" y2="52" stroke="var(--accent)" stroke-width="2"/>
    <line x1="34" y1="96" x2="80" y2="94" stroke="var(--ink-2)" stroke-width="1.5" opacity="0.6"/>
    <line x1="80" y1="94" x2="160" y2="96" stroke="var(--ink-2)" stroke-width="1.5" opacity="0.6"/>
    <line x1="160" y1="96" x2="206" y2="94" stroke="var(--ink-2)" stroke-width="1.5" opacity="0.6"/>

    <!-- Lifted long-range edges bridging occlusion -->
    <path d="M34 54 C84 18, 156 18, 206 52" fill="none" stroke="var(--amber)" stroke-width="1.7" stroke-dasharray="5 3"/>
    <path d="M80 56 C106 34, 134 34, 160 54" fill="none" stroke="var(--accent)" stroke-width="1.8"/>

    <!-- Detection nodes -->
    <circle cx="34" cy="54" r="5" fill="var(--accent)"/>
    <circle cx="80" cy="56" r="5" fill="var(--accent)"/>
    <circle cx="160" cy="54" r="5" fill="var(--accent)"/>
    <circle cx="206" cy="52" r="5" fill="var(--accent)"/>

    <circle cx="34" cy="96" r="4" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="1.4"/>
    <circle cx="80" cy="94" r="4" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="1.4"/>
    <circle cx="160" cy="96" r="4" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="1.4"/>
    <circle cx="206" cy="94" r="4" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="1.4"/>

    <text x="120" y="20" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--amber)">lifted edge E'</text>
    <text x="34" y="132" text-anchor="middle" font-family="var(--font-mono)" font-size="8" fill="var(--muted)">LDP</text>
  `),

  /* 10. MOT25-StAG (arXiv 2025) — Video-LLM tracking retrieval */
  mot25stag2025: THUMB_WRAP("mot25", `
    <!-- Stacked video frames -->
    <rect x="24" y="24" width="84" height="54" rx="6" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.3"/>
    <rect x="34" y="34" width="84" height="54" rx="6" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.3"/>
    <rect x="44" y="44" width="84" height="54" rx="6" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>

    <!-- Tracked bounding box inside front frame -->
    <rect x="64" y="56" width="28" height="30" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
    <circle cx="78" cy="65" r="3" fill="var(--accent)"/>
    <rect x="98" y="64" width="18" height="22" rx="2" fill="none" stroke="var(--border-strong)" stroke-width="1.2" stroke-dasharray="2 2"/>

    <!-- Query chip on right -->
    <rect x="148" y="34" width="70" height="32" rx="7" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.4"/>
    <text x="183" y="48" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--amber)">text query</text>
    <text x="183" y="59" text-anchor="middle" font-family="var(--font-mono)" font-size="8" fill="var(--ink-2)">LLaVA-Video</text>

    <!-- Retrieval arrow -->
    <path d="M183 66 C183 84, 156 84, 132 74" fill="none" stroke="var(--amber)" stroke-width="1.6"/>
    <path d="M137 71 L130 74 L135 79" fill="none" stroke="var(--amber)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>

    <text x="86" y="128" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--muted)">video frames</text>
    <text x="183" y="128" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--accent)">training-free</text>
  `),

  /* 11. Blind Knowledge Distillation (arXiv 2022) — Teacher -> soft targets -> Student */
  bkd2022: THUMB_WRAP("bkd", `
    <!-- Teacher box -->
    <rect x="24" y="42" width="54" height="54" rx="9" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.5" stroke-dasharray="4 3"/>
    <text x="51" y="66" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="600" fill="var(--amber)">T</text>
    <text x="51" y="81" text-anchor="middle" font-family="var(--font-mono)" font-size="8" fill="var(--ink-2)">noisy</text>

    <!-- Soft target probability bars in middle -->
    <g transform="translate(98,48)">
      <rect x="0" y="22" width="8" height="20" rx="2" fill="var(--accent)" opacity="0.35"/>
      <rect x="12" y="6" width="8" height="36" rx="2" fill="var(--accent)"/>
      <rect x="24" y="28" width="8" height="14" rx="2" fill="var(--amber)" opacity="0.65"/>
      <rect x="36" y="34" width="8" height="8" rx="2" fill="var(--muted)" opacity="0.4"/>
    </g>
    <path d="M78 69 H94 M144 69 H158" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M154 65 L160 69 L154 73" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Student box -->
    <rect x="162" y="42" width="54" height="54" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
    <text x="189" y="66" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="600" fill="var(--accent)">S</text>
    <text x="189" y="81" text-anchor="middle" font-family="var(--font-mono)" font-size="8" fill="var(--ink-2)">robust</text>

    <text x="120" y="128" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--muted)">blind distillation (T → S)</text>
  `)
};
