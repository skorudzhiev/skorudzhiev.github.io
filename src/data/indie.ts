import { applyIndiePublicationPolicy } from "./indie-policy";
import type { IndieProject, IndieTier } from "./indie-policy";

export type {
  IndieDisclosure,
  IndieMetric,
  IndieMetricCategory,
  IndieMilestone,
  IndieProject,
  IndieProjectLink,
  IndieStatus,
  IndieTier,
} from "./indie-policy";

export const tierLabels: Record<IndieTier, string> = {
  shipped: "Shipped / public",
  active: "Active builds",
  archive: "Lab / archive",
};

const indieProjectRecords: IndieProject[] = [
  {
    id: "continuum",
    title: "Continuum",
    role: "Independent product",
    disclosure: "public-product",
    tier: "shipped",
    status: "public-preview",
    statusLabel: "Public preview",
    startedAt: "2026-02-26",
    lastUpdatedAt: "2026-11-26",
    summary:
      "A local-first calculation workspace that turns readable notes into live results, with focused macOS, Windows, and Linux companions for quick calculations.",
    currentState:
      "Published desktop version 1.3.1 adds named calculation groups, controls to collapse or expand them, and a manager to rename, reorder, or ungroup regions. Pin and copy actions now use icons in the result rail. Quick Calculation, the full editor, and Canvas still share documents with conflict recovery and live variable cards. The homepage now presents widescreen and portrait product films, loading YouTube only after an explicit play action, and navigation fits narrow phones. The signed and notarized macOS build passed desktop and MCP smoke tests. Windows and Linux packages passed structure checks, with installation and runtime tests outstanding. The free local file reviewer remains available, and hosted API access stays closed.",
    progressStage: 5,
    progressLabel: "Shipped, learning, refining",
    lesson:
      "A product becomes easier to trust when its calculations, feature catalogue, documentation, and public claims all draw from the same product record.",
    nextObjective:
      "Learn how connected documents and Canvas calculators hold up in everyday work, complete Windows and Linux runtime acceptance, and keep hosted API access closed until its release gates pass.",
    capabilities: ["Web", "macOS", "Local-first", "Product system"],
    milestones: [
      {
        date: "2026-02-26",
        label: "The editor begins",
        description: "The first calculation workspace established the line-based note and live-result model.",
      },
      {
        date: "2026-06-19",
        label: "Production surface clarified",
        description: "Shipped features, starter calculators, and development-only experiments gained explicit boundaries.",
      },
      {
        date: "2026-07-30",
        label: "Pocket Scribe ships",
        description: "The macOS companion, quick-draft stack, and handoff into the full workspace became one product loop.",
      },
      {
        date: "2026-08-07",
        label: "Public preview refined",
        description: "Packaging, documentation, scrolling, and editor behavior received a release-focused polish pass.",
      },
      {
        date: "2026-08-09",
        label: "Development canvas contained",
        description: "Canvas, Blueprint, and local MCP workflows gained a dedicated development boundary while the production feature catalogue stayed explicit.",
      },
      {
        date: "2026-08-18",
        label: "Visual workflows become composable",
        description: "Editable paths, native canvas pieces, layout proposals, and document-composition tools expanded the gated visual workspace and its real campaign-capture workflow.",
      },
      {
        date: "2026-08-23",
        label: "Desktop delivery reaches three platforms",
        description: "Verified macOS, Windows, and Linux packages expanded the companion beyond its original Apple Silicon alpha.",
      },
      {
        date: "2026-08-26",
        label: "Founding demand test becomes explicit",
        description: "Regional reservation pricing, test-only license commerce, and canonical public documentation established a measured path toward a paid desktop release.",
      },
      {
        date: "2026-09-09",
        label: "Version 1.1.0 opens the desktop access path",
        description: "Free and Pro plans, a 14-day trial, payment recovery, and updated download guidance made the paid desktop path explicit while preserving access to existing work.",
      },
      {
        date: "2026-09-16",
        label: "Free companion gets a native finishing pass",
        description: "Quick Calculation became part of the Free desktop path, with preserved scratchpad handoff, a macOS lifecycle fix, and a restored branded tray icon.",
      },
      {
        date: "2026-09-22",
        label: "Version 1.1.4 refines visual workflows",
        description: "Fullscreen Canvas settings and staged Blueprint creation made visual workspace changes easier to review before applying them.",
      },
      {
        date: "2026-09-30",
        label: "Guides and tour explain the product through real problems",
        description: "Problem-led guides, a responsive guide library, captioned demos, and an interactive budget illustration connect everyday questions to editable calculations and explicit desktop access choices.",
      },
      {
        date: "2026-10-03",
        label: "Product comparisons become practical",
        description: "A sourced Soulver comparison pairs documented platform and feature differences with an editable hourly-rate example; clearer macOS guidance and refined guide layouts make the learning path easier to read.",
      },
      {
        date: "2026-10-10",
        label: "Developer tools arrive with a closed hosted-access gate",
        description: "Public developer documentation, downloadable agent tools, financial-model examples, and a free local file reviewer establish a separate API path without opening hosted trials or paid access.",
      },
      {
        date: "2026-10-13",
        label: "Version 1.2.0 makes formulas easier to discover",
        description: "Published desktop downloads add contextual formula suggestions, guided inputs, and evaluator previews, supported by native editor screenshots and updated guides.",
      },
      {
        date: "2026-10-15",
        label: "The Companion leads the product story",
        description: "A new captioned landing-page commercial connects the desktop Companion to the full calculation workspace.",
      },
      {
        date: "2026-10-20",
        label: "Version 1.3.0 connects calculations across surfaces",
        description: "Published downloads add shared document editing across Quick Calculation, the editor, and Canvas, with live variable cards, conflict recovery, source inspection, and currency-aware results. Native macOS acceptance is recorded; Windows and Linux runtime checks remain outstanding.",
      },
      {
        date: "2026-10-23",
        label: "Editor groups gain direct controls",
        description: "Merged editor work adds named regions, bulk folding controls, and a group manager that preserves calculations when groups are moved or removed. These controls later shipped in desktop version 1.3.1.",
      },
      {
        date: "2026-11-13",
        label: "Version 1.3.1 ships editor group controls",
        description: "The desktop release adds region management and simplifies result actions to pin and copy icons. The product site also adds desktop download entry points to its navigation and footer.",
      },
      {
        date: "2026-11-26",
        label: "The product film adapts to desktop and mobile",
        description: "Widescreen and portrait films replace the homepage walkthrough, with a local still until visitors choose to play and a direct viewing link if embedding is unavailable. Navigation now wraps on narrow phones. Player-opening requests are measured separately from confirmed playback or watch time.",
      },
    ],
    metrics: [
      {
        label: "Started",
        value: "Feb 2026",
        asOf: "2026-08-26",
        sourceNote: "Verified repository history",
        approved: true,
        category: "progress",
      },
      {
        label: "Available on",
        value: "Web + 3 desktop platforms",
        asOf: "2026-08-26",
        sourceNote: "Verified release documentation and platform smoke tests",
        approved: true,
        category: "release",
      },
    ],
    links: [{ label: "Open Continuum", href: "https://cntnm.xyz/" }],
    featured: true,
    accent: "#c85b3f",
    icon: "/assets/images/projects/Continuum.png",
    image: "/assets/images/indie/continuum.png",
    imageAlt: "Continuum editorial artwork showing a live calculation workspace",
    imagePosition: "center",
    supportingSystems: ["Public release artifact repository"],
  },
  {
    id: "subkeep",
    title: "SubKeep",
    role: "Independent product",
    disclosure: "public-product",
    tier: "shipped",
    status: "live",
    statusLabel: "Live product",
    startedAt: "2025-08-04",
    lastUpdatedAt: "2026-12-08",
    summary:
      "A Chrome extension that gives Google Keep stronger folder organization, focused note workflows, and local-first preferences.",
    currentState:
      "Latest merged extension work prepares version 0.0.8.7 and fixes adding a third active Free item in migrated workspaces, preserving saved organization and the three-item limit. Active rows also appear reliably after loading. The native Keep label visibility correction and production packaging safeguards remain included; publication of the latest Store package has not been independently confirmed. Website guidance now explains current Free limits, preserved and exportable saved items, and explicit trial activation without historical version numbers. The Christmas annual offer remains €24 for the first year, then €48/year, through December 31, 2026, Europe/Sofia, with clearer email-code sign-in. A separate, unchecked offers opt-in keeps promotional consent independent from release announcements and account access. No retention, conversion, or sales improvement is established.",
    progressStage: 5,
    progressLabel: "Shipped, listening, improving",
    lesson:
      "Browser-extension quality depends as much on defensive DOM behavior and clear permission boundaries as it does on the visible feature.",
    nextObjective:
      "Confirm the latest Store package and observe migrated Free workspaces, explicit trial signup, and the seasonal offer before drawing outcome conclusions.",
    capabilities: ["Chrome extension", "Svelte", "Local-first", "Fixture E2E"],
    milestones: [
      {
        date: "2025-08-04",
        label: "Specific frustration, focused extension",
        description: "The first version set out to make large Google Keep collections easier to organize.",
      },
      {
        date: "2026-01-16",
        label: "Public product loop",
        description: "The extension, landing experience, documentation, and deterministic release checks came together.",
      },
      {
        date: "2026-07-31",
        label: "Zen Mode",
        description: "A focused per-note reading and writing surface shipped with static-content preservation.",
      },
      {
        date: "2026-08-27",
        label: "Founding Preview stays reversible",
        description: "A minimized-permission store package and test-mode software-license flow prepared the next release without taking existing features away from unlicensed users.",
      },
      {
        date: "2026-08-31",
        label: "Founding Preview moves to Stripe",
        description: "A sandbox-validated subscription, billing, and signed activation flow replaced the earlier processor while production checkout and enforcement stayed closed.",
      },
      {
        date: "2026-09-10",
        label: "Commercial release line is rehearsed",
        description: "The isolated 0.0.7.0 release line exercised account, payment, recovery, and refund paths without changing what the published extension unlocks for existing users.",
      },
      {
        date: "2026-09-13",
        label: "Transition draft remains unpublished",
        description: "The 0.0.7.2 Store draft records a server-signed five-day update transition and in-Keep reminders, with the existing published extension left unchanged pending the final launch gate.",
      },
      {
        date: "2026-10-01",
        label: "Maintenance update submitted for review",
        description: "With 0.0.7.2 recorded as published, the tested 0.0.7.3 package was submitted for Store review to reduce background account requests without restarting the transition or changing access rules.",
      },
      {
        date: "2026-10-07",
        label: "Native label navigation becomes more reliable",
        description: "Confirmed label navigation and structural detection across localized Keep interfaces address failed label opening without changing SubKeep's interface language.",
      },
      {
        date: "2026-10-08",
        label: "First organization gains a guided path",
        description: "An existing-label picker, groups, setup guidance, guarded moves with Undo, and explicit opt-in measurement make the first useful organization easier to complete; merged implementation does not establish a retention lift.",
      },
      {
        date: "2026-10-09",
        label: "The next candidate improves sidebar readability",
        description: "Version 0.0.8.1 preparation adds clearer group guidance, stable text wrapping, readable dark dialogs, persistent group icons, and quiet successful label navigation, with Store publication still unconfirmed.",
      },
      {
        date: "2026-10-15",
        label: "A short film explains the organization loop",
        description: "An on-demand landing-page film shows label organization and Zen Mode with English captions, a keyboard-accessible transcript, and a visible Pro feature boundary.",
      },
      {
        date: "2026-11-02",
        label: "Plans and trial signup become clearer",
        description: "Merged 0.0.8.2 work labels Free and Pro capabilities, streamlines explicitly requested trials, and fixes signed-out account controls. Store publication and conversion gains remain unconfirmed.",
      },
      {
        date: "2026-11-16",
        label: "Free workspace selection and trial signup are refined",
        description: "Merged 0.0.8.3 work adds a changeable three-item Free workspace, preserves access to locked items for viewing and export, and starts eligible extension trials through email verification. Store publication remains unconfirmed.",
      },
      {
        date: "2026-12-01",
        label: "Free selection and installed-version guidance improve",
        description: "Merged 0.0.8.4 work fixes selection-checkbox alignment, hides the native Keep label list after the first Free selection, and shows the installed extension version in popup Settings.",
      },
      {
        date: "2026-12-03",
        label: "A bounded Christmas annual offer goes live",
        description: "Eligible Free and trial accounts can start annual Pro at €24 for the first year, then €48/year. New promotional checkouts close at midnight on January 1, 2027, Europe/Sofia; existing paid subscriptions keep their terms. Availability does not establish purchases or conversion gains.",
      },
      {
        date: "2026-12-04",
        label: "The next Store correction is verified",
        description: "Prepared 0.0.8.6 makes the native-label visibility toggle cover the whole label list across access modes while preserving setup and system navigation. Merged build safeguards separate Preview artifacts from enforcing production packages. Exact-package acceptance passed; replacing published Store 0.0.8.5 remains outstanding.",
      },
      {
        date: "2026-12-07",
        label: "Migrated Free workspaces regain their remaining slot",
        description: "Merged 0.0.8.7 work counts active items when adding to a migrated workspace and restores active rows after loading. Regression checks cover adding a third item, reload persistence, saved-item preservation, and blocking a fourth; the fix PR itself did not publish a Store package.",
      },
      {
        date: "2026-12-08",
        label: "Plan guidance and promotional consent become clearer",
        description: "Website changes explain current Free limits and trial activation, simplify the Christmas deadline, and clarify email-code sign-in. An independent, unchecked offers checkbox separates promotional consent from release announcements and account access; adding the opt-in does not send promotional mail.",
      },
    ],
    metrics: [
      {
        label: "Started",
        value: "Aug 2025",
        asOf: "2026-08-27",
        sourceNote: "Verified repository history",
        approved: true,
        category: "progress",
      },
      {
        label: "Release state",
        value: "Published extension",
        asOf: "2026-08-27",
        sourceNote: "Verified product documentation",
        approved: true,
        category: "release",
      },
    ],
    links: [{ label: "Visit SubKeep", href: "https://subkeep.fyi/" }],
    featured: true,
    accent: "#d69a15",
    icon: "/assets/images/projects/SubKeep.png",
    image: "/assets/images/indie/subkeep.jpg",
    imageAlt: "SubKeep folder organization artwork",
    imagePosition: "center",
  },
  {
    id: "gitglow",
    title: "GitGlow",
    role: "Independent product",
    disclosure: "public-product",
    tier: "shipped",
    status: "live",
    statusLabel: "Live product",
    startedAt: "2025-09-01",
    lastUpdatedAt: "2026-12-02",
    summary:
      "A local-first desktop application for exploring contribution patterns, repository activity, and the rhythm behind a body of Git work.",
    currentState:
      "GitGlow runs on macOS, Windows, and Linux. Published version 2.0.9 corrects desktop usage reporting: backgrounding flushes accumulated active minutes, document exit records one session end, and replay-pin events count successful pins rather than unpins. Session events now use the current phase across repository views, Settings, and GitHub authentication. Analytics remains on by default, preserves existing opt-outs, and has a free Settings off switch. It excludes repository contents, paths, prompts, account identity, and arbitrary text; session recording and automatic interaction capture remain disabled. Downloads include a signed and notarized universal macOS build, plus unsigned Windows x64 and Linux x86_64/ARM64 packages. The event-delivery regression passed in a browser with simulated desktop integration; packaged-webview delivery and live analytics storage remain unverified.",
    progressStage: 5,
    progressLabel: "Released, operating, learning",
    lesson:
      "Analytics become more useful when they help someone understand a working rhythm instead of simply producing a larger score.",
    nextObjective:
      "Observe how readers move from the learning guides, comparison, and product film into real repository review, while keeping the local workbench fast and legible.",
    capabilities: ["Desktop", "Tauri + Rust", "Git analytics", "Local agent workflows"],
    milestones: [
      {
        date: "2025-09-01",
        label: "Local Git patterns become visible",
        description: "The desktop foundation turned repository history into an explorable product surface.",
      },
      {
        date: "2025-11-13",
        label: "Product operations added",
        description: "A separate service began handling billing and entitlement boundaries around the desktop app.",
      },
      {
        date: "2026-02-04",
        label: "Version 1.4.2",
        description: "Repository scope, hook stability, development entitlements, and release handling were tightened.",
      },
      {
        date: "2026-08-27",
        label: "Desktop support reaches Linux",
        description: "AppImage and Debian packages joined hardened macOS and Windows delivery with checksums and platform-specific download paths.",
      },
      {
        date: "2026-08-28",
        label: "Agent Cockpit joins the product",
        description: "Governed missions, approval records, worktree-aware change maps, metadata-only replays, and handoff exports connected GitGlow to existing MCP clients.",
      },
      {
        date: "2026-09-03",
        label: "Local workflows become observable",
        description: "Agent-assisted journal reports, a guarded release path, and an encrypted local flight recorder made repository work easier to review without turning private source into durable telemetry.",
      },
      {
        date: "2026-09-13",
        label: "Version 2.0 ships the repository workbench",
        description: "The daily workbench added structured diffs, staging, commit drafts, branches, conflict recovery, history tools, and clearer Free/Pro boundaries while preserving the existing product surfaces.",
      },
      {
        date: "2026-09-20",
        label: "Version 2.0.3 makes review work more concrete",
        description: "Persistent terminal tabs and diff-bound review confidence brought everyday command and verification work into the repository workbench without obscuring stale results.",
      },
      {
        date: "2026-09-29",
        label: "Version 2.0.4 unifies the workspace",
        description: "A redesigned repository workspace, shared commit inspection, clearer navigation, and four coordinated themes made daily Git work more cohesive.",
      },
      {
        date: "2026-10-01",
        label: "Version 2.0.5 keeps review state current",
        description: "The published release refreshes selected diffs after Git changes, separates agent runs by attention and recency, and reduces repeated public download requests; exact public macOS acceptance is recorded separately from Windows and Linux package checks.",
      },
      {
        date: "2026-10-03",
        label: "Learning connects Git basics to real review work",
        description: "Beginner lessons and practical sandbox exercises cover commits, branches, remotes, recovery, conflicts, staging, and worktrees, alongside guides for reviewing Claude Code, Codex, and ChatGPT changes.",
      },
      {
        date: "2026-10-12",
        label: "A sourced comparison supports everyday Git decisions",
        description: "The GitHub Desktop comparison links documented capabilities to a practical review exercise, while an official Product Hunt badge connects the homepage to the product listing.",
      },
      {
        date: "2026-10-15",
        label: "Real review work becomes a product film",
        description: "The homepage adds an on-demand film showing precise staging, checks, terminal work, and authentic agent monitoring, with a privacy-enhanced player that loads after Play.",
      },
      {
        date: "2026-10-28",
        label: "Version 2.0.7 adds controllable product measurement",
        description: "The published release explains bounded product analytics at first launch and keeps a free privacy off switch on every plan. Existing opt-outs remain off; disabling analytics stops new requests and resets the installation ID.",
      },
      {
        date: "2026-11-10",
        label: "Version 2.0.8 expands optional product analytics",
        description: "The release adds approximate active time and selected completed-workflow events, with an updated privacy notice and the existing free opt-out.",
      },
      {
        date: "2026-12-02",
        label: "Version 2.0.9 corrects desktop usage reporting",
        description: "Published downloads fix repeated session ends on backgrounding, share current session context across views, and record replay pins only after success. Existing analytics choices remain respected. Browser verification covers request delivery across reload; historical event totals do not establish active installations.",
      },
    ],
    metrics: [
      {
        label: "Started",
        value: "2025",
        asOf: "2026-09-13",
        sourceNote: "Verified repository and public work history",
        approved: true,
        category: "progress",
      },
      {
        label: "Desktop platforms",
        value: "macOS + Windows + Linux",
        asOf: "2026-09-13",
        sourceNote: "Verified product and release documentation",
        approved: true,
        category: "release",
      },
    ],
    links: [{ label: "Visit GitGlow", href: "https://gitglow.dev/" }],
    featured: true,
    accent: "#df744d",
    icon: "/assets/images/projects/GitGlow.png",
    image: "/assets/images/projects/GitGlow.png",
    imageAlt: "GitGlow app icon",
    supportingSystems: ["Entitlement API", "Public release artifacts"],
  },
  {
    id: "green-compass",
    title: "Green Compass",
    role: "Product contribution / collaboration",
    disclosure: "public-product",
    tier: "shipped",
    status: "live",
    statusLabel: "Live collaboration",
    startedAt: "2024-12-05",
    lastUpdatedAt: "2026-08-08",
    summary:
      "A mobile-first climate-action product that turns broad sustainability goals into approachable guidance and concrete next steps.",
    currentState:
      "My contribution spans a cohesive mobile and web product surface, including an editorial marketing system, responsive presentation, and product roadmap storytelling.",
    progressStage: 5,
    progressLabel: "Live collaboration, evolving",
    lesson:
      "Mission-driven products become more credible when the interface translates large ambitions into specific actions without overstating impact.",
    nextObjective:
      "Keep the public product story aligned with the roadmap and the practical actions available today.",
    capabilities: ["Mobile", "Web", "Product design", "Collaboration"],
    milestones: [
      {
        date: "2024-12-05",
        label: "Web foundation",
        description: "The product gained a public surface for its mission, roadmap, and practical guidance.",
      },
      {
        date: "2025-04-18",
        label: "Shared product system",
        description: "Mobile and web work converged around a clearer product and content model.",
      },
      {
        date: "2026-08-08",
        label: "Editorial redesign",
        description: "The marketing experience was rebuilt around a cohesive eco-tech visual language and more legible storytelling.",
      },
    ],
    metrics: [
      {
        label: "Collaboration since",
        value: "Dec 2024",
        asOf: "2026-08-08",
        sourceNote: "Verified local project history",
        approved: true,
        category: "progress",
      },
      {
        label: "Public surfaces",
        value: "Mobile + web",
        asOf: "2026-08-08",
        sourceNote: "Verified product documentation",
        approved: true,
        category: "release",
      },
    ],
    links: [{ label: "Visit Green Compass", href: "https://greencompass.app/" }],
    featured: true,
    accent: "#4a7b59",
    icon: "/assets/images/projects/GCLogo-no-bg.png",
    image: "/assets/images/indie/green-compass.jpg",
    imageAlt: "Person walking through a green landscape used in the Green Compass product story",
    imagePosition: "center 45%",
  },
  {
    id: "pangolines",
    title: "Pangolines",
    role: "Independent game",
    disclosure: "public-product",
    tier: "active",
    status: "public-preview",
    statusLabel: "Public build",
    startedAt: "2025-03-29",
    lastUpdatedAt: "2027-01-01",
    summary:
      "Pip has eight lanterns to light and a lost hatchling to get home. Each shot can split a bubble into two smaller ones to dodge.",
    currentState:
      "The Lantern Trail is playable now. Each of its eight chapters has four levels and a guardian fight. Light a lantern to unlock a power or a companion. Your browser saves each cleared stage, so you can leave the trail and pick up where you stopped.",
    progressStage: 5,
    progressLabel: "The Lantern Trail · 40 stages",
    lesson:
      "A single volley could leave twelve scores floating over the next target. Adding nearby hits together kept the reward visible and gave players a clear view of the next bounce.",
    nextObjective:
      "Watch how new players handle the first split and whether they spot the warning before a guardian strikes.",
    capabilities: ["Story", "Arcade", "Classic", "Keyboard and touch", "Offline play"],
    milestones: [
      {
        date: "2025-03-29",
        label: "First bubbles",
        description: "The core movement, projectile, split, and collision loop established the playable foundation.",
      },
      {
        date: "2025-06-12",
        label: "Modes and progression",
        description: "Arcade, campaign structure, power-ups, and persistent high scores expanded the loop.",
      },
      {
        date: "2026-08-02",
        label: "Neon Canopy",
        description: "A cohesive procedural-biome redesign landed across desktop and mobile layouts.",
      },
      {
        date: "2027-01-01",
        label: "The Lantern Trail",
        description: "Eight guardians, three new companions and a map of the journey. Each guardian has a painted arena and a distinct attack pattern.",
      },
    ],
    metrics: [
      {
        label: "Started",
        value: "Mar 2025",
        asOf: "2026-08-02",
        sourceNote: "Verified repository history",
        approved: true,
        category: "progress",
      },
      {
        label: "Build availability",
        value: "Public web build",
        asOf: "2027-01-01",
        sourceNote: "Verified public build and tests",
        approved: true,
        category: "progress",
      },
    ],
    links: [{ label: "Play Pangolines", href: "https://pangolines.vercel.app/" }],
    featured: false,
    accent: "#2c8c80",
    icon: "/assets/images/indie/icons/pangolines-icon.png",
    image: "/assets/images/indie/pangolines-veilfin.webp",
    imageAlt: "Suri dodges striped lanes of falling water beneath a giant manta ray in a blue cave.",
    screenshots: [
      { src: "/assets/images/indie/pangolines-trail.webp", alt: "Pip at the third stop on the map with two lanterns lit and the first companion unlocked.", caption: "The Lantern Trail" },
      { src: "/assets/images/indie/pangolines-veilfin.webp", alt: "Suri dodges striped lanes of falling water beneath a giant manta ray in a blue cave.", caption: "Veilfin, guardian of the falls" },
    ],
    imagePosition: "center",
  },
  {
    id: "attik",
    title: "Attik",
    role: "Private independent product",
    disclosure: "private-product-facts",
    tier: "active",
    status: "private-beta",
    statusLabel: "Private foundation",
    startedAt: "2026-07-31",
    lastUpdatedAt: "2026-10-22",
    summary:
      "A bilingual home-inventory PWA designed to keep English and Bulgarian item names searchable together while protecting records and photos.",
    currentState:
      "The rebuilt private interface brings bilingual inventory search into a command palette, keeps item capture and editing close to the browsing context, and makes nested places easier to explore. Repair, missing-item, sale, donation, and disposal decisions have direct actions with Undo. Translation corrections can become verified dictionary entries, and quick changes preserve later edits when a conflict occurs. The product remains a private household inventory build.",
    progressStage: 3,
    progressLabel: "Core system proven",
    lesson:
      "Private household software earns trust through boring details: authorization boundaries, recovery paths, careful photo handling, and language-aware search.",
    nextObjective: "Exercise the complete capture-and-find loop with a real household inventory before expanding the feature set.",
    capabilities: ["PWA", "Bilingual search", "Security", "Private data"],
    milestones: [
      {
        date: "2026-07-31",
        label: "Product boundary defined",
        description: "The first version locked the bilingual, private household inventory wedge.",
      },
      {
        date: "2026-08-01",
        label: "Secure foundation",
        description: "Authentication, authorization, inventory, photos, documentation, and local setup landed together.",
      },
      {
        date: "2026-08-15",
        label: "Browsing reflects the real inventory",
        description: "Location imagery, availability filters, and migration-tolerant views made the private capture-and-find loop more resilient.",
      },
      {
        date: "2026-08-31",
        label: "Private deployment becomes recoverable",
        description: "Tailnet-only hosting, account recovery, and tested backup and restore operations moved the household inventory onto a controlled local production stack.",
      },
      {
        date: "2026-09-07",
        label: "Inventory browsing becomes steadier",
        description: "Live filters now preserve selected controls, with clearer loading and action feedback during everyday inventory work.",
      },
      {
        date: "2026-09-19",
        label: "Location browsing gets a focused workspace",
        description: "A searchable location tree and selected-space detail view made it easier to inspect, organize, and return to the household hierarchy across desktop and mobile.",
      },
      {
        date: "2026-10-22",
        label: "The second interface connects everyday inventory decisions",
        description: "A rebuilt desktop and mobile interface adds a bilingual command palette, contextual item drawers, nested-place browsing, decision actions with Undo, and verified translation corrections while preserving private access.",
      },
    ],
    metrics: [
      {
        label: "Current stage",
        value: "Private foundation",
        asOf: "2026-08-31",
        sourceNote: "Verified private product documentation",
        approved: true,
        category: "progress",
      },
    ],
    links: [],
    featured: false,
    accent: "#8a604d",
    icon: "/assets/images/indie/icons/attik.svg",
  },
  {
    id: "cozy-tower-climber",
    title: "Rafterkin",
    role: "Independent game",
    disclosure: "private-product-facts",
    tier: "active",
    status: "active-build",
    statusLabel: "Playable private build",
    startedAt: "2026-08-08",
    lastUpdatedAt: "2026-08-22",
    summary:
      "A local-first arcade game about helping sixteen cozy climbers cross sixteen towers by turning running momentum into higher jumps.",
    currentState:
      "The private build now spans sixteen 100-floor chapters with replayable journeys, campaign trail maps, and sixteen distinct species-aware 2.5D character rigs whose richer anatomy, clothing, and palettes preserve existing saves, replays, and gameplay behavior.",
    progressStage: 4,
    progressLabel: "Full campaign, tuning feel",
    lesson:
      "Movement feel improves when physical velocity, earned jump momentum, and midair control are modeled as related but distinct systems.",
    nextObjective: "Validate the expanded campaign, progression, and movement tuning through complete hands-on journeys before release.",
    capabilities: ["Phaser", "Arcade physics", "Offline PWA", "Input systems"],
    milestones: [
      {
        date: "2026-08-08",
        label: "Pip enters the tower",
        description: "The original game loop, deterministic tower, progression, controls, and accessibility foundation shipped together.",
      },
      {
        date: "2026-08-09",
        label: "Authored climb",
        description: "Tower patterns, touch haptics, and momentum behavior moved the slice from system demo toward an intentional game.",
      },
      {
        date: "2026-08-13",
        label: "Sixteen-tower journey",
        description: "Campaign replay, climber customization, prestige, cosmetics, and immersive tower artwork turned the initial climb into a complete long-form progression loop.",
      },
      {
        date: "2026-08-20",
        label: "The journey gains a visible identity",
        description: "Trail maps, customizable tower appearances, and layered character rigs made campaign progress and the sixteen climbers more expressive without changing the deterministic climb.",
      },
      {
        date: "2026-08-22",
        label: "Sixteen climbers become distinct",
        description: "Species-specific silhouettes, materials, clothing, portraits, and natural palettes replaced the earlier shared mascot treatment without breaking progression compatibility.",
      },
    ],
    metrics: [
      {
        label: "Campaign scope",
        value: "16 towers",
        asOf: "2026-08-22",
        sourceNote: "Verified game documentation and tests",
        approved: true,
        category: "release",
      },
      {
        label: "Playable climbers",
        value: "16 characters",
        asOf: "2026-08-22",
        sourceNote: "Verified gameplay specification",
        approved: true,
        category: "progress",
      },
    ],
    links: [],
    featured: false,
    accent: "#775f93",
    icon: "/assets/images/indie/icons/rafterkin.png",
    image: "/assets/images/indie/cozy-tower-climber.png",
    imageAlt: "Pip at the beginning of a cozy clockwork tower climb",
    imagePosition: "center 20%",
  },
  {
    id: "dropstead",
    title: "Tumbleworks",
    role: "Independent game",
    disclosure: "private-product-facts",
    tier: "active",
    status: "public-preview",
    statusLabel: "Community preview",
    startedAt: "2026-08-09",
    lastUpdatedAt: "2026-08-19",
    summary:
      "A portrait-first falling-piece crafting puzzle where completed jobs become miniature scenes and every shipped mode works without an account.",
    currentState:
      "The Community Preview includes an 18-job campaign, daily and endless modes, deterministic challenge codes, local saves, offline PWA support, accessibility controls, tactile material themes, and a smoother dragged-piece descent with a short recovery window.",
    progressStage: 4,
    progressLabel: "Community preview complete",
    lesson:
      "A familiar puzzle grammar becomes its own product when progression, material feedback, scene-building, and mobile ergonomics all reinforce the same theme.",
    nextObjective: "Use complete campaign playthroughs to tune pacing, difficulty, and the boundary between shipped preview features and future release plans.",
    capabilities: ["Puzzle game", "Offline PWA", "Deterministic play", "Local saves"],
    milestones: [
      {
        date: "2026-08-09",
        label: "Community Preview opens",
        description: "The accountless campaign, authored jobs, challenge modes, local progression, and offline release boundary landed together.",
      },
      {
        date: "2026-08-10",
        label: "Campaign becomes a place",
        description: "Completion flow, evolving scenes, material skins, mobile reliability, and tactile feedback gave each job a clearer sense of arrival.",
      },
      {
        date: "2026-08-19",
        label: "Dragged drops become recoverable",
        description: "A slower render-only descent added a brief cancellation window for accidental drops while preserving deterministic board state and replay behavior.",
      },
    ],
    metrics: [
      {
        label: "Authored jobs",
        value: "18",
        asOf: "2026-08-19",
        sourceNote: "Verified private product documentation",
        approved: true,
        category: "progress",
      },
      {
        label: "Campaign steps",
        value: "6",
        asOf: "2026-08-19",
        sourceNote: "Verified gameplay documentation",
        approved: true,
        category: "release",
      },
    ],
    links: [],
    featured: false,
    accent: "#b06f4f",
  },
  {
    id: "lumen-reef",
    title: "Nodal Bloom",
    role: "Independent game",
    disclosure: "private-product-facts",
    tier: "active",
    status: "public-preview",
    statusLabel: "Release 0.1.0",
    startedAt: "2026-08-11",
    lastUpdatedAt: "2026-08-11",
    summary:
      "A free, accountless 3D strategy game about routing energy through a living spatial ecosystem and keeping it coherent under pressure.",
    currentState:
      "Release 0.1.0 contains six campaign regions, deterministic seeded expeditions, three difficulty profiles, local saves, procedural audio, and complete offline play after the first download.",
    progressStage: 4,
    progressLabel: "First full release, observing play",
    lesson:
      "A dense strategy system becomes learnable when the network view, close-up dioramas, guided controls, and deterministic simulation all explain the same ecosystem.",
    nextObjective: "Play through the full campaign across desktop and touch layouts, then refine the moments where spatial state or network pressure is hardest to read.",
    capabilities: ["Three.js", "Strategy game", "Seeded expeditions", "Offline play"],
    milestones: [
      {
        date: "2026-08-11",
        label: "The reef becomes playable",
        description: "Six regions, ten node archetypes, authored events, mutations, expeditions, persistence, accessibility, and offline support shipped as release 0.1.0.",
      },
    ],
    metrics: [
      {
        label: "Campaign regions",
        value: "6",
        asOf: "2026-08-11",
        sourceNote: "Verified private product documentation",
        approved: true,
        category: "release",
      },
      {
        label: "Authored events",
        value: "24",
        asOf: "2026-08-11",
        sourceNote: "Verified release documentation",
        approved: true,
        category: "progress",
      },
    ],
    links: [],
    featured: false,
    accent: "#327d83",
    icon: "/assets/images/indie/icons/nodal-bloom.png",
  },
  {
    id: "velumis",
    title: "Masswake",
    role: "Independent game",
    disclosure: "private-product-facts",
    tier: "active",
    status: "active-build",
    statusLabel: "Playable private build",
    startedAt: "2026-08-10",
    lastUpdatedAt: "2026-08-22",
    summary:
      "An original meditative physics odyssey where every movement ejects part of your mass and restraint matters as much as direction.",
    currentState:
      "The playable build spans a 60-arena campaign across eight realms with deterministic rivals and replays, now reinforced by realm-specific spatial soundscapes, scalable vistas, clearer controls, and polished scenery across compact and ultrawide layouts.",
    progressStage: 4,
    progressLabel: "Full campaign, balancing and hardening",
    lesson:
      "A simple physical rule can sustain a long campaign when realms, rivals, abilities, progression, and presentation expand the decisions without changing the deterministic core.",
    nextObjective: "Balance the full difficulty and store progression, validate Android thermals on physical hardware, and continue full-campaign playtesting without changing replay or save behavior.",
    capabilities: ["Phaser", "Physics game", "Android + PWA", "Deterministic replays"],
    milestones: [
      {
        date: "2026-08-10",
        label: "First playable realm",
        description: "The mass-conserving movement system became an original playable campaign foundation.",
      },
      {
        date: "2026-08-11",
        label: "Eight realms unfold",
        description: "The campaign expanded across distinct worlds, forms, abilities, responsive layouts, and an original visual and audio identity.",
      },
      {
        date: "2026-08-13",
        label: "Difficulty and earned progression",
        description: "Three challenge modes, story-gated utilities, Lumens, deterministic rivals, replay-safe loadouts, and bounded Android rendering completed the main progression loop.",
      },
      {
        date: "2026-08-22",
        label: "The realms gain depth",
        description: "Procedural spatial soundscapes, scalable vistas, and cleaner scenery seams made each realm more immersive without changing the deterministic campaign core.",
      },
    ],
    metrics: [
      {
        label: "Campaign arenas",
        value: "60",
        asOf: "2026-08-22",
        sourceNote: "Verified private product documentation",
        approved: true,
        category: "progress",
      },
      {
        label: "Realms",
        value: "8",
        asOf: "2026-08-22",
        sourceNote: "Verified gameplay documentation",
        approved: true,
        category: "release",
      },
    ],
    links: [],
    featured: false,
    accent: "#7358a8",
    icon: "/assets/images/indie/icons/masswake.png",
  },
  {
    id: "thin-shell",
    title: "ThinShell",
    role: "Independent macOS utility",
    disclosure: "private-product-facts",
    tier: "active",
    status: "private-beta",
    statusLabel: "Unsigned development beta",
    startedAt: "2026-08-07",
    lastUpdatedAt: "2026-08-07",
    summary:
      "A focused macOS terminal that collapses to one row and expands again without replacing its shell, jobs, buffer, directory, or partial input.",
    currentState:
      "Version 0.1.0 establishes a persistent PTY, compact and expanded modes, zsh-aware expansion, three skins, terminal preferences, local packaging, and no telemetry.",
    progressStage: 4,
    progressLabel: "Development beta complete",
    lesson:
      "A deliberately small utility still needs deep respect for process continuity, input state, accessibility, packaging, and native platform behavior.",
    nextObjective: "Use the beta daily and harden the terminal edge cases that only real shell work reveals.",
    capabilities: ["macOS", "Swift", "PTY lifecycle", "Local utility"],
    milestones: [
      {
        date: "2026-08-07",
        label: "From one row to a real terminal",
        description: "The entire 0.1.0 foundation, verification path, documentation, and local release process landed in the first focused build.",
      },
    ],
    metrics: [
      {
        label: "Current version",
        value: "0.1.0 beta",
        asOf: "2026-08-07",
        sourceNote: "Verified private product documentation",
        approved: true,
        category: "release",
      },
      {
        label: "Target",
        value: "macOS 14+",
        asOf: "2026-08-07",
        sourceNote: "Verified platform requirements",
        approved: true,
        category: "progress",
      },
    ],
    links: [],
    featured: false,
    accent: "#4c6171",
  },
  {
    id: "lattice",
    title: "Lattice",
    role: "Private independent system",
    disclosure: "private-product-facts",
    tier: "active",
    status: "active-build",
    statusLabel: "Working private system",
    startedAt: "2026-03-31",
    lastUpdatedAt: "2026-04-08",
    summary:
      "A private multi-project content system that turns source material into reusable clips, insights, campaigns, drafts, visuals, and feedback loops.",
    currentState:
      "Input, Thinking, Gallery, Expression, and Feedback systems share a project-scoped data model, workflow pipeline, and local storage boundary.",
    progressStage: 3,
    progressLabel: "Core workflow connected",
    lesson:
      "AI-assisted content becomes more useful when context, generation, visual guidance, and feedback remain connected to the project that produced them.",
    nextObjective: "Run the full loop on real project campaigns and remove the workflow steps that do not earn their complexity.",
    capabilities: ["Next.js", "PostgreSQL", "AI workflows", "Content system"],
    milestones: [
      {
        date: "2026-03-31",
        label: "Project context gets a home",
        description: "The Input System established durable sources, context, knowledge, and notes.",
      },
      {
        date: "2026-04-08",
        label: "The loop closes",
        description: "Thinking, expression, gallery, and feedback became one project-scoped operating system.",
      },
    ],
    metrics: [
      {
        label: "Current stage",
        value: "Private working system",
        asOf: "2026-04-08",
        sourceNote: "Verified private product documentation",
        approved: true,
        category: "progress",
      },
    ],
    links: [],
    featured: false,
    accent: "#7d6540",
    icon: "/assets/images/indie/icons/lattice.png",
  },
  {
    id: "postiz-chat-bridge",
    title: "Hypeford",
    role: "Private operations tool",
    disclosure: "private-product-facts",
    tier: "active",
    status: "active-build",
    statusLabel: "Private operations system",
    startedAt: "2026-08-07",
    lastUpdatedAt: "2026-12-16",
    summary:
      "A private campaign workspace for drafting, reviewing, and coordinating social content, newsletters, and community follow-ups with explicit approval before delivery.",
    currentState:
      "Hypeford combines a campaign desk, saved profile previews, multi-project planning, and device-local calendar times. Merged campaign work adds editable planned dates, saved Pinterest drafts for review, and clearer confirmations during delivery. Unsent campaigns can be archived and restored locally, and connection alerts explain when action is needed. Publishing remains user-owned, with copy and export first and a private Buffer CSV/media handoff. Capacity checks were accepted for an invitation-only pilot. Customer admission, charging, and operational email remain disabled. Newsletter delivery remains in simulation, and Community Desk still uses manual engagement and approvals.",
    progressStage: 4,
    progressLabel: "Connected workflow, guarded writes",
    lesson:
      "Automation feels safer when the unavailable actions are visible, approval context is explicit, and a demo never pretends to contact a live service.",
    nextObjective: "Reassess capacity before expanding pilot access and validate newsletter delivery and Community Desk adapters when demand requires them.",
    capabilities: ["Operations console", "MCP", "Marketing Brain", "Guarded writes"],
    milestones: [
      {
        date: "2026-08-07",
        label: "Safety before writes",
        description: "The bridge, campaign console, demo mode, approval summary, and production operations guide shipped as one bounded foundation.",
      },
      {
        date: "2026-08-12",
        label: "Postiz becomes visible",
        description: "Read-only synchronization, local preview profiles, editable drafts, and explicit Apply behavior connected the console to the self-hosted source of truth.",
      },
      {
        date: "2026-08-13",
        label: "Profiles and publishing stay guarded",
        description: "Grounded profile suggestions, standalone drafts, Threads previews, restart tooling, and confirmation-protected live writes extended the workflow without hiding its boundaries.",
      },
      {
        date: "2026-08-17",
        label: "Campaign delivery becomes traceable",
        description: "Timeline controls, local status updates, batch approvals, immutable delivery confirmation, exact scheduling, and connected-draft recovery closed the loop from plan to provider state.",
      },
      {
        date: "2026-08-26",
        label: "Provider recovery becomes operational",
        description: "Overdue delivery visibility, Bluesky draft recovery, connected X campaigns, and safer deployment restarts strengthened the path from approved draft to confirmed provider state.",
      },
      {
        date: "2026-09-04",
        label: "Campaign review reaches the provider boundary",
        description: "A full review workbench, provenance-aware activity, real thread previews, and exact schedule review clarified every step before the final Postiz confirmation.",
      },
      {
        date: "2026-09-08",
        label: "Partial delivery recovery stays visible",
        description: "Campaign status and recovery now remain clear when a delivery needs a retry, preserving the distinction between a planned action and confirmed provider state.",
      },
      {
        date: "2026-09-14",
        label: "Research stays separate from outreach",
        description: "A project-scoped opportunity queue and Reddit research lane added qualified, read-only discovery with manual capture and approval-gated API access; neither lane publishes or contacts people automatically.",
      },
      {
        date: "2026-09-27",
        label: "Research gains a budget and a focused review loop",
        description: "Cached candidate reassessment, bounded X searches, saved scan plans, and local reply campaigns connect discovery to manual completion while keeping thread review and provider writes explicit.",
      },
      {
        date: "2026-10-03",
        label: "Product campaigns stay with their assigned accounts",
        description: "Project-specific X routing and account checks keep product campaigns attached to their intended channels, blocking missing or mismatched destinations while preserving explicit delivery approval.",
      },
      {
        date: "2026-10-21",
        label: "The campaign desk gains durable workflow modules",
        description: "A rebuilt workspace supports disconnected drafting, account settings, Social Scanner, Agent Flows, and persistent newsletter editing and journeys. Newsletter execution remains a local simulation rather than delivered mail.",
      },
      {
        date: "2026-10-22",
        label: "Community work becomes a reviewable local workflow",
        description: "Community Desk persists manual conversations, reply drafts, exact approvals, simulations, and follow-ups with live adapters still pending. Multi-project Today selection and device-local calendar times improve daily planning.",
      },
      {
        date: "2026-10-23",
        label: "Postiz Chat Bridge becomes Hypeford",
        description: "The existing product adopts the Hypeford name while preserving its data and browser sessions; saved profile previews also become visible on campaign timelines.",
      },
      {
        date: "2026-10-30",
        label: "Publishing handoffs and private launch work consolidate",
        description: "Copy and export become the primary publishing path, with a private Buffer handoff and refined campaign-date editing. Billing, limits, and recovery work consolidate privately while charging and customer admission remain disabled.",
      },
      {
        date: "2026-11-02",
        label: "Campaign read-back regains reliability",
        description: "Private synchronization fixes restore delivery read-back and local campaign associations without modifying provider posts or expanding publishing access.",
      },
      {
        date: "2026-12-07",
        label: "Unsent campaigns can leave the active workspace reversibly",
        description: "Merged work adds local archive and restore for unsent drafts, preserving content and requiring a fresh preview after restoration. Campaigns with approval or delivery evidence stay protected, and archiving does not contact the publishing provider. Live deployment remains unconfirmed.",
      },
      {
        date: "2026-12-08",
        label: "Connection alerts explain what needs attention",
        description: "Merged work separates synchronization failures from manual connection checks and explains their publishing implications and recovery steps. Generic notices stay in the app, while notification preferences and duplicate suppression remain respected; live alert delivery is not established by tests.",
      },
      {
        date: "2026-12-16",
        label: "Campaign review adds Pinterest drafts and editable dates",
        description: "Merged changes let users save Pinterest posts for review and set or change planned dates on eligible drafts. Provider scheduling still requires explicit confirmation. Capacity checks were accepted for an invitation-only pilot.",
      },
    ],
    metrics: [
      {
        label: "Preview coverage",
        value: "X + Bluesky + Threads",
        asOf: "2026-09-04",
        sourceNote: "Verified private operations documentation",
        approved: true,
        category: "release",
      },
    ],
    links: [],
    featured: false,
    accent: "#4e6a63",
    icon: "/assets/images/indie/icons/hypeford.svg",
    iconDark: "/assets/images/indie/icons/hypeford-dark.svg",
  },
  {
    id: "tendli",
    title: "Tendli",
    role: "Product experiment",
    disclosure: "private-product-facts",
    tier: "archive",
    status: "paused",
    statusLabel: "Paused experiment",
    startedAt: "2025-07-03",
    lastUpdatedAt: "2025-07-07",
    summary: "A cross-platform Flutter experiment exploring the first loop of a small virtual companion.",
    currentState: "The initial cross-platform shell and UI loop are preserved as a bounded product experiment rather than an active roadmap.",
    progressStage: 2,
    progressLabel: "Prototype complete, paused",
    lesson: "Cross-platform reach is not a substitute for a sharply defined daily reason to return.",
    nextObjective: "Revisit only if a specific companion loop proves stronger than the general product idea.",
    capabilities: ["Flutter", "Cross-platform", "Companion loop"],
    milestones: [
      {
        date: "2025-07-03",
        label: "Cross-platform shell",
        description: "The first Flutter foundation established mobile, desktop, and web targets.",
      },
      {
        date: "2025-07-07",
        label: "UI loop explored",
        description: "A short focused pass tested the companion interaction before the project was paused.",
      },
    ],
    metrics: [
      {
        label: "Experiment window",
        value: "Jul 2025",
        asOf: "2025-07-07",
        sourceNote: "Verified private repository history",
        approved: true,
        category: "progress",
      },
    ],
    links: [],
    featured: false,
    accent: "#9c6f54",
  },
  {
    id: "better-finder",
    title: "BetterFinder",
    role: "Browser experiment",
    disclosure: "private-product-facts",
    tier: "archive",
    status: "paused",
    statusLabel: "Completed prototype",
    startedAt: "2025-08-30",
    lastUpdatedAt: "2025-09-12",
    summary: "A Chrome extension prototype for finding and highlighting text across complex pages, frames, and shadow roots.",
    currentState: "The prototype explored content-script boundaries, keyboard workflows, inaccessible-frame feedback, and non-destructive highlighting.",
    progressStage: 2,
    progressLabel: "Technical prototype complete",
    lesson: "The hard part of better page search is not the input field; it is accurately explaining what the browser could not inspect.",
    nextObjective: "Keep the implementation as reusable research unless a narrow audience demonstrates a repeatable need.",
    capabilities: ["Chrome extension", "Svelte", "DOM traversal", "Accessibility"],
    milestones: [
      {
        date: "2025-08-30",
        label: "Search beyond the obvious DOM",
        description: "The first implementation explored frames, shadow roots, and safe text highlighting.",
      },
      {
        date: "2025-09-12",
        label: "Keyboard loop refined",
        description: "Hotkeys and interaction improvements completed the focused technical prototype.",
      },
    ],
    metrics: [
      {
        label: "Prototype window",
        value: "2 weeks",
        asOf: "2025-09-12",
        sourceNote: "Verified private repository history",
        approved: true,
        category: "progress",
      },
    ],
    links: [],
    featured: false,
    accent: "#5d7488",
  },
];

export const indieSnapshotDate = "2027-01-01";

function validateIndieProjectRecords(projects: IndieProject[]) {
  const ids = new Set<string>();
  const isoDate = /^\d{4}-\d{2}-\d{2}$/;

  for (const project of projects) {
    if (!project.id || ids.has(project.id)) {
      throw new Error(`Indie Log project IDs must be present and unique: ${project.id || "<missing>"}`);
    }
    ids.add(project.id);

    if (!isoDate.test(project.startedAt) || !isoDate.test(project.lastUpdatedAt)) {
      throw new Error(`Indie Log project dates must use YYYY-MM-DD: ${project.id}`);
    }
    if (project.startedAt > project.lastUpdatedAt) {
      throw new Error(`Indie Log project start date is after its latest update: ${project.id}`);
    }
    if (project.milestones.length === 0) {
      throw new Error(`Indie Log projects need at least one milestone: ${project.id}`);
    }

    for (const milestone of project.milestones) {
      if (!isoDate.test(milestone.date)) {
        throw new Error(`Indie Log milestone dates must use YYYY-MM-DD: ${project.id}`);
      }
    }

    for (const metric of project.metrics) {
      if (!metric.label || !metric.value || !metric.sourceNote || !isoDate.test(metric.asOf)) {
        throw new Error(`Indie Log metrics require a value, source note, and as-of date: ${project.id}`);
      }
      if (!metric.approved) {
        throw new Error(`Unapproved Indie Log metrics must not enter the published dataset: ${project.id}`);
      }
    }

    if (project.disclosure === "private-product-facts" && project.links.length > 0) {
      throw new Error(`Private-product-facts records must not publish links: ${project.id}`);
    }
    if (project.disclosure === "private-product-facts" && project.featured) {
      throw new Error(`Private-product-facts records must not become featured stories: ${project.id}`);
    }

    for (const link of project.links) {
      const url = new URL(link.href);
      if (url.hostname === "github.com" && project.disclosure === "private-product-facts") {
        throw new Error(`Private repository links must not be published: ${project.id}`);
      }
    }
  }
}

validateIndieProjectRecords(indieProjectRecords);

export const indieProjects = applyIndiePublicationPolicy(indieProjectRecords);
