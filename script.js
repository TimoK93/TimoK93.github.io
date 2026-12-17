/* ==========================================================================
   Dr.-Ing. Timo Kaiser — Publications, Filtering, Theme & Lineage Schematic
   ========================================================================== */

const PUBLICATIONS = [
  {
    id: "monoqpm2026",
    venueTag: "TMLR 2026",
    venueType: "main",
    firstAuthor: false,
    topics: ["uq"],
    title: "MonoQPM: Splitting Features into Concepts for Inherent Interpretability and Predictive Performance",
    authors: "T. Norrenbrock, R. Zimmermann, **T. Kaiser**, S. Biswas, N. Kose, B. Rosenhahn",
    venueFull: "Transactions on Machine Learning Research (TMLR), October 2026.",
    tldr: "Decomposes deep visual representations into monosemantic concepts to achieve inherent interpretability while preserving competitive predictive accuracy.",
    links: [
      { label: "PDF", url: "https://www.tnt.uni-hannover.de/papers/data/2286/8595_MonoQPM_Splitting_Feature.pdf" },
      { label: "OpenReview", url: "https://openreview.net/forum?id=8bQNRlFQhZ" },
      { label: "Code", url: "https://github.com/ThomasNorr/MonoQPM" }
    ],
    bibtex: `@article{norrenbrock2026monoqpm,
  title={MonoQPM: Splitting Features into Concepts for Inherent Interpretability and Predictive Performance},
  author={Norrenbrock, Thomas and Zimmermann, Robert and Kaiser, Timo and Biswas, Sovan and Kose, Neslihan and Rosenhahn, Bodo},
  journal={Transactions on Machine Learning Research (TMLR)},
  year={2026}
}`
  },
  {
    id: "chiqpm2025",
    venueTag: "NeurIPS 2025",
    venueType: "main",
    firstAuthor: false,
    topics: ["uq"],
    title: "CHiQPM: Calibrated Hierarchical Interpretable Image Classification",
    authors: "T. Norrenbrock, **T. Kaiser**, S. Biswas, N. Kose, R. Manuvinakurike, B. Rosenhahn",
    venueFull: "Advances in Neural Information Processing Systems (NeurIPS), 38, pp. 14396–14448, 2025.",
    tldr: "Combines calibrated uncertainty estimation with hierarchical, globally interpretable concept-based classification.",
    links: [
      { label: "PDF", url: "https://www.tnt.uni-hannover.de/papers/data/1801/CHiQPM__Calibrated_Hierarchical_Interpretable_Image_Classification__1_-1.pdf" },
      { label: "OpenReview", url: "https://openreview.net/forum?id=jDJUjqUies" },
      { label: "arXiv", url: "https://arxiv.org/abs/2511.20779" },
      { label: "Code", url: "https://github.com/ThomasNorr/chiqpm" }
    ],
    bibtex: `@inproceedings{norrenbrock2025chiqpm,
  title={CHiQPM: Calibrated Hierarchical Interpretable Image Classification},
  author={Norrenbrock, Thomas and Kaiser, Timo and Biswas, Sovan and Kose, Neslihan and Manuvinakurike, Ramesh and Rosenhahn, Bodo},
  booktitle={Advances in Neural Information Processing Systems (NeurIPS)},
  volume={38},
  pages={14396--14448},
  year={2025}
}`
  },
  {
    id: "uncertainsam2025",
    venueTag: "ICML 2025",
    venueType: "main",
    firstAuthor: true,
    roleLabel: "First Author",
    topics: ["uq"],
    title: "UncertainSAM: Fast and Efficient Uncertainty Quantification of the Segment Anything Model",
    authors: "**T. Kaiser**, T. Norrenbrock, B. Rosenhahn",
    venueFull: "International Conference on Machine Learning (ICML), PMLR, pp. 28670–28688, 2025.",
    tldr: "Introduces a lightweight, post-hoc Bayesian uncertainty estimator for SAM and SAM2 that produces calibrated pixel- and mask-level uncertainty without retraining.",
    links: [
      { label: "PDF", url: "https://www.tnt.uni-hannover.de/papers/data/1784/USAM.pdf" },
      { label: "PMLR", url: "https://proceedings.mlr.press/v267/kaiser25a.html" },
      { label: "arXiv", url: "https://arxiv.org/abs/2505.05049" },
      { label: "Code", url: "https://github.com/GreenAutoML4FAS/UncertainSAM" }
    ],
    bibtex: `@inproceedings{kaiser2025uncertainsam,
  title={UncertainSAM: Fast and Efficient Uncertainty Quantification of the Segment Anything Model},
  author={Kaiser, Timo and Norrenbrock, Thomas and Rosenhahn, Bodo},
  booktitle={International Conference on Machine Learning (ICML)},
  series={PMLR},
  pages={28670--28688},
  year={2025}
}`
  },
  {
    id: "biologicalneeds2025",
    venueTag: "IEEE TMI 2025",
    venueType: "main",
    firstAuthor: true,
    roleLabel: "First Author",
    topics: ["bio"],
    title: "Cell Tracking According to Biological Needs: Strong Mitosis-Aware Multi-Hypothesis Tracker with Aleatoric Uncertainty",
    authors: "**T. Kaiser**, M. Schier, B. Rosenhahn",
    venueFull: "IEEE Transactions on Medical Imaging (TMI), 2025.",
    tldr: "Models aleatoric detection and association uncertainty directly inside a mitosis-aware multi-hypothesis tracking formulation for biologically consistent lineage reconstruction.",
    links: [
      { label: "PDF", url: "https://www.tnt.uni-hannover.de/papers/data/1792/BiologicalNeeds.pdf" },
      { label: "DOI", url: "https://doi.org/10.1109/TMI.2025.3583148" },
      { label: "arXiv", url: "https://arxiv.org/abs/2403.15011" },
      { label: "Code", url: "https://github.com/TimoK93/BiologicalNeeds" }
    ],
    bibtex: `@article{kaiser2025biologicalneeds,
  title={Cell Tracking According to Biological Needs: Strong Mitosis-Aware Multi-Hypothesis Tracker with Aleatoric Uncertainty},
  author={Kaiser, Timo and Schier, Maximilian and Rosenhahn, Bodo},
  journal={IEEE Transactions on Medical Imaging (TMI)},
  year={2025},
  doi={10.1109/TMI.2025.3583148}
}`
  },
  {
    id: "qpm2025",
    venueTag: "ICLR 2025",
    venueType: "main",
    firstAuthor: false,
    topics: ["uq"],
    title: "QPM: Discrete Optimization for Globally Interpretable Image Classification",
    authors: "T. Norrenbrock, **T. Kaiser**, S. Biswas, R. Manuvinakurike, B. Rosenhahn",
    venueFull: "International Conference on Learning Representations (ICLR), 2025.",
    tldr: "Formulates sparse, globally interpretable classification via quadratic programming to obtain compact human-inspectable decision layers.",
    links: [
      { label: "OpenReview", url: "https://openreview.net/forum?id=GlAeL0I8LX" },
      { label: "arXiv", url: "https://arxiv.org/abs/2502.20130" },
      { label: "Code", url: "https://github.com/ThomasNorr/QPM" }
    ],
    bibtex: `@inproceedings{norrenbrock2025qpm,
  title={QPM: Discrete Optimization for Globally Interpretable Image Classification},
  author={Norrenbrock, Thomas and Kaiser, Timo and Biswas, Sovan and Manuvinakurike, Ramesh and Rosenhahn, Bodo},
  booktitle={International Conference on Learning Representations (ICLR)},
  year={2025}
}`
  },
  {
    id: "chota2024",
    venueTag: "ECCVW 2024",
    venueType: "workshop",
    firstAuthor: true,
    roleLabel: "First Author",
    topics: ["bio"],
    title: "CHOTA: A Higher Order Accuracy Metric for Cell Tracking",
    authors: "**T. Kaiser**, V. Ulman, B. Rosenhahn",
    venueFull: "European Conference on Computer Vision Workshops (ECCVW), Springer, pp. 122–138, 2024.",
    tldr: "Extends higher-order tracking evaluation (HOTA) to branching biological cell lineages; adopted in the official Cell Tracking Challenge Python package (py-ctcmetrics).",
    links: [
      { label: "PDF", url: "https://www.tnt.uni-hannover.de/papers/data/1740/CHOTA.pdf" },
      { label: "Code / PyPI", url: "https://github.com/CellTrackingChallenge/py-ctcmetrics" }
    ],
    bibtex: `@inproceedings{kaiser2024chota,
  title={CHOTA: A Higher Order Accuracy Metric for Cell Tracking},
  author={Kaiser, Timo and Ulman, Vladimir and Rosenhahn, Bodo},
  booktitle={European Conference on Computer Vision Workshops (ECCVW)},
  pages={122--138},
  publisher={Springer},
  year={2024}
}`
  },
  {
    id: "hypersparse2023",
    venueTag: "ICCVW 2023",
    venueType: "workshop",
    firstAuthor: true,
    roleLabel: "Co-First Author*",
    topics: ["efficient"],
    title: "HyperSparse Neural Networks: Shifting Exploration to Exploitation Through Adaptive Regularization",
    authors: "P. Glandorf*, **T. Kaiser***, B. Rosenhahn",
    venueFull: "IEEE/CVF International Conference on Computer Vision Workshops (ICCVW), pp. 1234–1243, 2023.",
    tldr: "Achieves extreme neural network sparsity (up to 99.8%) without binary pruning masks via adaptive weight regularization shifting from exploration to exploitation.",
    links: [
      { label: "PDF", url: "https://www.tnt.uni-hannover.de/papers/data/1683/RCV-0007.pdf" },
      { label: "arXiv", url: "https://arxiv.org/abs/2308.07163" }
    ],
    bibtex: `@inproceedings{glandorf2023hypersparse,
  title={HyperSparse Neural Networks: Shifting Exploration to Exploitation Through Adaptive Regularization},
  author={Glandorf, Patrick and Kaiser, Timo and Rosenhahn, Bodo},
  booktitle={IEEE/CVF International Conference on Computer Vision Workshops (ICCVW)},
  pages={1234--1243},
  year={2023}
}`
  },
  {
    id: "compensation2023",
    venueTag: "CVPRW 2023",
    venueType: "workshop",
    firstAuthor: true,
    roleLabel: "First Author",
    topics: ["efficient"],
    title: "Compensation Learning in Semantic Segmentation",
    authors: "**T. Kaiser**, C. Reinders, B. Rosenhahn",
    venueFull: "IEEE/CVF Conference on Computer Vision and Pattern Recognition Workshops (CVPRW), pp. 3267–3278, 2023.",
    tldr: "Improves semantic segmentation robustness under label errors and hard boundary classes by learning pixel-wise compensation signals.",
    links: [
      { label: "PDF", url: "https://www.tnt.uni-hannover.de/papers/data/1653/03.pdf" },
      { label: "arXiv", url: "https://arxiv.org/abs/2304.13428" },
      { label: "Code", url: "https://github.com/tnt-LUH/compensation_learning" }
    ],
    bibtex: `@inproceedings{kaiser2023compensation,
  title={Compensation Learning in Semantic Segmentation},
  author={Kaiser, Timo and Reinders, Christoph and Rosenhahn, Bodo},
  booktitle={IEEE/CVF Conference on Computer Vision and Pattern Recognition Workshops (CVPRW)},
  pages={3267--3278},
  year={2023}
}`
  },
  {
    id: "aplift2021",
    venueTag: "ICCV 2021",
    venueType: "main",
    firstAuthor: true,
    roleLabel: "Co-First Author*",
    topics: ["bio"],
    title: "Making Higher Order MOT Scalable: An Efficient Approximate Solver for Lifted Disjoint Paths",
    authors: "A. Hornakova*, **T. Kaiser***, P. Swoboda, M. Rolinek, B. Rosenhahn, R. Henschel",
    venueFull: "IEEE/CVF International Conference on Computer Vision (ICCV), pp. 6330–6340, 2021.",
    tldr: "Introduces a scalable Lagrange-decomposition message-passing solver for Lifted Disjoint Paths, making higher-order multi-object tracking tractable on crowded sequences.",
    links: [
      { label: "PDF", url: "https://www.tnt.uni-hannover.de/papers/data/1531/08638.pdf" },
      { label: "arXiv", url: "https://arxiv.org/abs/2108.10606" },
      { label: "Code", url: "https://github.com/TimoK93/ApLift" }
    ],
    bibtex: `@inproceedings{hornakova2021making,
  title={Making Higher Order MOT Scalable: An Efficient Approximate Solver for Lifted Disjoint Paths},
  author={Hornakova, Andrea and Kaiser, Timo and Swoboda, Paul and Rolinek, Michal and Rosenhahn, Bodo and Henschel, Roberto},
  booktitle={IEEE/CVF International Conference on Computer Vision (ICCV)},
  pages={6330--6340},
  year={2021}
}`
  },
  {
    id: "mot25stag2025",
    venueTag: "arXiv 2025",
    venueType: "preprint",
    firstAuthor: false,
    topics: ["bio"],
    title: "Multi-Object Tracking Retrieval with LLaVA-Video: A Training-Free Solution to MOT25-StAG Challenge",
    authors: "Y. Yang, Y. Xu, **T. Kaiser**, H. Cheng, B. Rosenhahn, M. Y. Yang",
    venueFull: "arXiv preprint arXiv:2511.03332, 2025.",
    tldr: "Uses video large language models in a training-free pipeline for language-grounded spatio-temporal multi-object tracking retrieval.",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2511.03332" },
      { label: "PDF", url: "https://arxiv.org/pdf/2511.03332.pdf" }
    ],
    bibtex: `@article{yang2025mot25stag,
  title={Multi-Object Tracking Retrieval with LLaVA-Video: A Training-Free Solution to MOT25-StAG Challenge},
  author={Yang, Y. and Xu, Y. and Kaiser, Timo and Cheng, H. and Rosenhahn, Bodo and Yang, M. Y.},
  journal={arXiv preprint arXiv:2511.03332},
  year={2025}
}`
  },
  {
    id: "bkd2022",
    venueTag: "arXiv 2022",
    venueType: "preprint",
    firstAuthor: true,
    roleLabel: "First Author",
    topics: ["efficient"],
    title: "Blind Knowledge Distillation for Robust Image Classification",
    authors: "**T. Kaiser**, L. Ehmann, C. Reinders, B. Rosenhahn",
    venueFull: "arXiv preprint arXiv:2211.11355, 2022.",
    tldr: "Demonstrates how blind knowledge distillation mitigates label noise and boosts classification generalization without requiring clean validation subsets.",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2211.11355" },
      { label: "PDF", url: "https://arxiv.org/pdf/2211.11355.pdf" },
      { label: "Code", url: "https://github.com/TimoK93/blind_knowledge_distillation" }
    ],
    bibtex: `@article{kaiser2022blind,
  title={Blind Knowledge Distillation for Robust Image Classification},
  author={Kaiser, Timo and Ehmann, Lukas and Reinders, Christoph and Rosenhahn, Bodo},
  journal={arXiv preprint arXiv:2211.11355},
  year={2022}
}`
  }
];

function formatAuthors(str) {
  return str.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function renderPublications(filter = "all") {
  const container = document.getElementById("pub-list");
  if (!container) return;

  const filtered = PUBLICATIONS.filter((p) => {
    if (filter === "all") return true;
    if (filter === "first") return p.firstAuthor;
    if (filter === "main") return p.venueType === "main";
    return p.topics.includes(filter);
  });

  container.innerHTML = filtered.map((p) => {
    const venueClass =
      p.venueType === "workshop"
        ? "venue-badge workshop"
        : p.venueType === "preprint"
          ? "venue-badge preprint"
          : "venue-badge";

    const roleHtml = p.roleLabel
      ? `<span class="role-badge">${p.roleLabel}</span>`
      : "";

    const linksHtml = p.links
      .map(
        (l) =>
          `<a class="pub-btn" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`
      )
      .join("");

    const thumbSvg = (typeof PAPER_THUMBS !== "undefined" && PAPER_THUMBS[p.id]) ? PAPER_THUMBS[p.id] : "";

    return `
      <article class="pub-card" data-id="${p.id}">
        <div class="pub-layout">
          <div class="pub-thumb">${thumbSvg}</div>
          <div class="pub-main">
            <div class="pub-top">
              <span class="${venueClass}">${p.venueTag}</span>
              ${roleHtml}
            </div>
            <h3>${p.title}</h3>
            <p class="pub-authors">${formatAuthors(p.authors)}</p>
            <p class="pub-venue-full">${p.venueFull}</p>
            <p class="pub-tldr">${p.tldr}</p>
            <div class="pub-actions">
              ${linksHtml}
              <button class="pub-btn bib-toggle" type="button" aria-expanded="false" aria-controls="bib-${p.id}">BibTeX</button>
            </div>
            <div class="bib-box" id="bib-${p.id}" hidden>
              <div class="bib-bar">
                <span>BibTeX citation</span>
                <button class="mini-btn bib-copy" type="button" data-bib-id="${p.id}">Copy</button>
              </div>
              <pre class="bib-code">${escapeHtml(p.bibtex)}</pre>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

/* Theme management */
function initTheme() {
  const root = document.documentElement;
  const saved = localStorage.getItem("tk-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initial = saved || (prefersDark ? "dark" : "light");
  root.setAttribute("data-theme", initial);

  const toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("tk-theme", next);
      if (window.__drawLineage) window.__drawLineage();
    });
  }
}

/* Filter buttons & BibTeX toggles */
function initPublicationInteractions() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderPublications(btn.dataset.filter);
    });
  });

  const pubList = document.getElementById("pub-list");
  if (pubList) {
    pubList.addEventListener("click", async (e) => {
      const toggle = e.target.closest(".bib-toggle");
      if (toggle) {
        const box = document.getElementById(toggle.getAttribute("aria-controls"));
        if (!box) return;
        const willOpen = box.hidden;
        box.hidden = !willOpen;
        toggle.setAttribute("aria-expanded", String(willOpen));
        return;
      }

      const copyBtn = e.target.closest(".bib-copy");
      if (copyBtn) {
        const pub = PUBLICATIONS.find((p) => p.id === copyBtn.dataset.bibId);
        if (!pub) return;
        try {
          await navigator.clipboard.writeText(pub.bibtex);
          copyBtn.textContent = "Copied!";
          setTimeout(() => { copyBtn.textContent = "Copy"; }, 1600);
        } catch {
          copyBtn.textContent = "Select & Copy";
        }
      }
    });
  }
}

/* Email copy buttons */
function initEmailCopy() {
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.copyEmail;
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        btn.textContent = "Copied!";
        setTimeout(() => { btn.textContent = "Copy"; }, 1600);
      } catch {
        btn.textContent = email;
      }
    });
  });
}

/* Scientific Schematic: Mitosis-Aware MHT resolving an early false split a posteriori
   Faithful to Kaiser et al., IEEE TMI 2025 (Fig. 3): competing hypotheses h1 vs h2
   resolved at k=5 using Erlang cell-cycle mitosis costs. */
function initLineageCanvas() {
  const canvas = document.getElementById("lineage-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let progress = reducedMotion ? 1 : 0;
  let rafId = null;

  // Frame x-coordinates (k=1..5)
  const frames = [0.09, 0.29, 0.49, 0.69, 0.89];

  function drawSegment(x1, y1, x2, y2, u) {
    if (u <= 0) return;
    const t = Math.min(1, u);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t);
    ctx.stroke();
  }

  function draw() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(320, Math.round(rect.width));
    const h = Math.max(136, Math.round(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const styles = getComputedStyle(document.documentElement);
    const accent = styles.getPropertyValue("--accent").trim() || "#0d6e6e";
    const amber = styles.getPropertyValue("--amber").trim() || "#b45309";
    const border = styles.getPropertyValue("--border").trim() || "#dde3e0";
    const muted = styles.getPropertyValue("--muted").trim() || "#607073";
    const surface = styles.getPropertyValue("--surface").trim() || "#ffffff";

    ctx.clearRect(0, 0, w, h);

    const xs = frames.map((f) => f * w);
    const yMain = 0.48 * h;
    const yFalseBranch = 0.22 * h;
    const yTrueUp = 0.29 * h;
    const yTrueDn = 0.67 * h;
    const yOther = 0.80 * h;

    // Frame columns k=1..5
    ctx.font = '500 10px "JetBrains Mono", monospace';
    xs.forEach((x, idx) => {
      ctx.strokeStyle = border;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.moveTo(x, 12);
      ctx.lineTo(x, h - 22);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = muted;
      ctx.textAlign = "center";
      ctx.fillText(`k=${idx + 1}`, x, h - 8);
    });

    // Progress phases across k=1 -> k=5, then a-posteriori resolution (0.82..1.0)
    const p12 = Math.max(0, Math.min(1, progress / 0.22));
    const p23 = Math.max(0, Math.min(1, (progress - 0.22) / 0.20));
    const p34 = Math.max(0, Math.min(1, (progress - 0.42) / 0.18));
    const p45 = Math.max(0, Math.min(1, (progress - 0.60) / 0.20));
    const resolved = Math.max(0, Math.min(1, (progress - 0.80) / 0.20));

    // Background companion cell track (certain motion, tight variance)
    ctx.strokeStyle = muted;
    ctx.globalAlpha = 0.42;
    ctx.lineWidth = 1.6;
    drawSegment(xs[0], yOther, xs[1], yOther + 2, p12);
    drawSegment(xs[1], yOther + 2, xs[2], yOther - 2, p23);
    drawSegment(xs[2], yOther - 2, xs[3], yOther + 1, p34);
    drawSegment(xs[3], yOther + 1, xs[4], yOther, p45);

    // Hypothesis h1 (false early mitosis at k=2) — fades out once penalized by Erlang cost at k=5
    const h1Alpha = 0.88 - 0.62 * resolved;
    ctx.strokeStyle = amber;
    ctx.globalAlpha = h1Alpha;
    ctx.lineWidth = 1.7;
    ctx.setLineDash([4, 3]);
    drawSegment(xs[0], yMain, xs[1], yFalseBranch, p12);
    ctx.setLineDash([]);

    // Ambiguous detection Gaussian density ellipse at k=2 (large Sigma from test-time shifts)
    if (p12 > 0.6) {
      const ellAlpha = Math.min(1, (p12 - 0.6) / 0.4) * (0.20 - 0.08 * resolved);
      ctx.fillStyle = amber;
      ctx.globalAlpha = ellAlpha;
      ctx.beginPath();
      ctx.ellipse(xs[1], (yMain + yFalseBranch) * 0.5, 16, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = amber;
      ctx.globalAlpha = ellAlpha * 2.2;
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 2]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Hypothesis h2 (biologically consistent track: k=1..4 continuous, true mitosis at k=5)
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.45 + 0.55 * resolved;
    ctx.lineWidth = 2.2;
    drawSegment(xs[0], yMain, xs[1], yMain, p12);
    drawSegment(xs[1], yMain, xs[2], yMain, p23);
    drawSegment(xs[2], yMain, xs[3], yMain, p34);
    // True mitosis split k=4 -> k=5
    drawSegment(xs[3], yMain, xs[4], yTrueUp, p45);
    drawSegment(xs[3], yMain, xs[4], yTrueDn, p45);

    // Draw cell nodes
    function node(x, y, r, fill, stroke, alpha = 1) {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    }

    // Companion nodes
    node(xs[0], yOther, 3.5, surface, muted, 0.55);
    if (p12 >= 0.98) node(xs[1], yOther + 2, 3.5, surface, muted, 0.55);
    if (p23 >= 0.98) node(xs[2], yOther - 2, 3.5, surface, muted, 0.55);
    if (p34 >= 0.98) node(xs[3], yOther + 1, 3.5, surface, muted, 0.55);
    if (p45 >= 0.98) node(xs[4], yOther, 3.5, surface, muted, 0.55);

    // Main lineage nodes
    node(xs[0], yMain, 4.5, accent, null, 1);
    if (p12 >= 0.95) {
      node(xs[1], yMain, 4.5, accent, null, 1);
      // Over-segmented / clutter detection at k=2
      node(xs[1], yFalseBranch, 4, surface, amber, h1Alpha);
    }
    if (p23 >= 0.95) node(xs[2], yMain, 4.5, accent, null, 1);
    if (p34 >= 0.95) {
      // Mitosis parent node at k=4
      node(xs[3], yMain, 9, accent, null, 0.16);
      node(xs[3], yMain, 4.8, accent, null, 1);
    }
    if (p45 >= 0.95) {
      node(xs[4], yTrueUp, 4.5, accent, null, 1);
      node(xs[4], yTrueDn, 4.5, accent, null, 1);
    }

    // Annotations
    ctx.textAlign = "left";
    ctx.font = '500 10px "JetBrains Mono", monospace';
    if (p12 >= 0.95) {
      ctx.globalAlpha = h1Alpha;
      ctx.fillStyle = amber;
      ctx.fillText(resolved > 0.5 ? "h₁ rejected" : "h₁: false split?", xs[1] + 9, yFalseBranch + 3);
    }
    if (p45 >= 0.9) {
      ctx.globalAlpha = 0.95;
      ctx.fillStyle = accent;
      ctx.textAlign = "right";
      ctx.fillText("h₂ selected", xs[4] - 10, yTrueUp - 7);
    }
    ctx.globalAlpha = 1;
  }

  function animate() {
    progress = Math.min(1, progress + 0.011);
    draw();
    if (progress < 1) {
      rafId = requestAnimationFrame(animate);
    }
  }

  window.__drawLineage = draw;
  window.addEventListener("resize", draw);

  const resetBtn = document.getElementById("lineage-reset");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (rafId) cancelAnimationFrame(rafId);
      progress = 0;
      animate();
    });
  }

  if (reducedMotion) {
    draw();
  } else {
    animate();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  initTheme();
  renderPublications("all");
  initPublicationInteractions();
  initEmailCopy();
  initLineageCanvas();
});
