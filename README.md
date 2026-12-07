# Car-Rental-Wiki

A static, browsable **car rental business process wiki**, using **Alpha Global Holdings** (including its Alpha Fleet fleet leasing business) as the reference company. It documents 220 processes across 11 domains and 26 process groups, each with a process-flow diagram image, swim-lane roles and a step-by-step table, plus 5 Enterprise Architecture (EA) diagrams. The home page describes it as a "Process Reference".

It is aimed at consultants and analysts who need a structured reference for how a large car rental company operates (reservations, counter, return and turnaround, fleet acquisition/maintenance/remarketing, customer service and loyalty, revenue management, damage and claims, corporate sales, fleet leasing, marketing, finance, HR, technology) and which systems support each step.

> **Note on content.** The processes, steps, KPIs, systems and pain points are illustrative reference material compiled independently. They are not official documentation of Alpha Global Holdings, Alpha Fleet, Palantir, Salesforce, SAP or any other named company, and nothing in the repository cites sources for individual statements. Treat them as a starting point to validate.

## Live site

`.github/workflows/deploy.yml` publishes the repository root to GitHub Pages on every push to `main`. The site URL is produced by the `deploy-pages` step at run time and is not written in the repo, so none is stated here. The site assumes the base path `/Car-Rental-Wiki/` (see `search.html` and `search-index.json`), i.e. a project site. The repo is private; check **Settings > Pages** or the latest Actions run for the URL.

## Hierarchy and IDs

| Level | Meaning | Where it lives |
|-------|---------|----------------|
| L1 | Domain (11) | top-level folder, e.g. `rental-operations/` |
| L2 | Process group (26) | `<L1>/<l2-slug>/` |
| L3 | Process (220) | `<L1>/<l2-slug>/<pid>.html` (a flat file, not a folder) |
| L4 | Steps within a process | "L4 Process Steps" table on each process page (steps numbered like `1.1`) |

IDs are `<L1 code>-<L2 code>-<NN>`, e.g. `RA-RS-01`; file names are lower-case (`ra-rs-01.html`, `assets/img/ra-rs-01.png`).

| L1 domain (folder) | Processes | L2 groups (folder, code, count) |
|--------------------|-----------|---------------------------------|
| Rental Operations (`rental-operations`) | 30 | `reservations-booking` `RA-RS` 10, `counter-operations` `RA-CO` 10, `vehicle-return-turnaround` `RA-RT` 10 |
| Fleet Management (`fleet-management`) | 30 | `fleet-acquisition` `FL-FA` 10, `vehicle-maintenance` `FL-VM` 10, `fleet-remarketing` `FL-RM` 10 |
| Customer Service & Loyalty (`customer-service`) | 24 | `customer-experience` `CS-EX`, `loyalty-alpha-plus` `CS-LY`, `digital-app-journey` `CS-DP` (8 each) |
| Revenue Management & Pricing (`revenue-management`) | 16 | `yield-rate-management` `RM-YM`, `channel-distribution` `RM-CH` |
| Damage, Claims & Risk (`damage-claims`) | 16 | `damage-assessment` `DM-DC`, `insurance-subrogation` `DM-IN` |
| Commercial & Corporate Sales (`commercial-sales`) | 16 | `corporate-accounts` `CO-CA`, `partnerships-channels` `CO-PR` |
| Fleet Leasing & Alpha Fleet B2B (`fleet-leasing`) | 16 | `fleet-leasing-operations` `LB-FL`, `fleet-management-services` `LB-FM` |
| Marketing & Digital Commerce (`marketing`) | 16 | `digital-marketing` `MK-DM`, `brand-pr` `MK-BR` |
| Finance & Accounting (`finance`) | 24 | `revenue-accounting` `FN-AR`, `accounts-payable` `FN-AP`, `financial-control` `FN-FC` |
| Human Resources & Workforce (`human-resources`) | 16 | `workforce-management` `HR-WF`, `talent-development` `HR-TA` |
| Technology & Systems (`technology`) | 16 | `it-operations` `IT-OP`, `digital-transformation` `IT-DT` |

Unlisted groups have 8 processes (`01` to `08`). EA diagrams (folder `ea/`): **EA-01** Car Rental System Landscape, **EA-02** Customer Rental Journey Data Flow, **EA-03** Fleet Operations and Vehicle Lifecycle, **EA-04** Revenue Management and Distribution Architecture, **EA-05** Damage Claims and Insurance Integration.

## Repository layout

```
.
├── CLAUDE.md                     Project rules, hard constraints, resume and EA commands (see below)
├── index.html                    Home page: domain cards with completion counts, sidebar
├── search.html                   Search results page (reads search-index.json)
├── search-index.json             220 entries (processes only; EA diagrams are not indexed)
├── .nojekyll                     Skip Jekyll on GitHub Pages
├── .deploy                       Free-text marker file touched to force a redeploy
├── .github/workflows/deploy.yml  GitHub Pages deploy on push to main
├── assets/
│   ├── css/wiki.css              Shared styles
│   ├── js/wiki.js                Sidebar, lightbox/zoom, search box
│   └── img/                      <pid>.png per process (220) + ea-01..05.png
├── ea/
│   ├── index.html                EA index
│   └── ea-01.html .. ea-05.html  One page per EA diagram
└── <L1-folder>/                  11 domain folders
    ├── index.html                L1 page (lists every process in the domain)
    └── <l2-slug>/
        ├── index.html            L2 page
        └── <pid>.html            One process page
```

A process page has: header (ID, title, domain breadcrumb, systems tags), description with Trigger and Outcome, Process Flow Diagram (an `<img>` for `assets/img/<pid>.png`, click to enlarge), Swim Lanes - Role Assignments, and the L4 Process Steps table (Step, Name, Role, System, Input, Output, KPI/Target, DP, EX, Pain Point/Risk).

## View it locally

No build step; the repo is static files. Search is hard-coded to the `/Car-Rental-Wiki/` base path, so serve the **parent** folder of your clone:

```bash
# run from the directory that CONTAINS the Car-Rental-Wiki folder
python3 -m http.server 8000
# open http://localhost:8000/Car-Rental-Wiki/
```

(Fonts load from Google Fonts, so some styling needs internet access.)

## Build, regenerate and validate

**Deploy:** pushing to `main` runs `deploy.yml`: checkout, `configure-pages@v4`, `upload-pages-artifact@v3` with `path: '.'`, `deploy-pages@v4`. There is no build job and no manual-dispatch trigger.

**Generation:** `CLAUDE.md` documents this workflow, but its tooling is **not committed to this repo**:

- Resume generation: `python3 scripts/generate_car_rental_wiki.py --start RA-CO-03`
- EA diagrams ("run last"): `python3 scripts/generate_car_rental_ea_diagrams.py`
- There is no `scripts/` folder, no diagram sources and no `processes.json` here (`CLAUDE.md`: local only, never push). Diagrams are PNGs "via mmdc CLI" per `CLAUDE.md`, but no render command is given.

I have not run any of this. No validator, tests or `package.json` exist. Manual checks that fit the structure: each `<pid>.html` has a matching `assets/img/<pid>.png` and a `search-index.json` entry (both held for all 220 when counted); a static scan of internal links found no broken `href`/`src` targets.

## Current status

Counted from the files on `main`:

| Item | Count |
|------|-------|
| L1 domains | 11 |
| L2 process groups | 26 |
| Process pages (L3) | 220 |
| Process PNG diagrams | 220 |
| EA diagrams | 5 pages, 5 PNGs |
| Search index entries | 220 |

The home page reports "220/220 complete (100%)" and each domain card shows full completion, which matches the files. `CLAUDE.md` says "220 processes, 11 L1 domains", which also matches. Pages carry no queued/complete badges and the repo has no list of planned-but-missing processes, so there is no known remaining process backlog.

Minor notes: EA diagrams are not in the search index; the `systems` and `steps_preview` fields are empty in every index entry, and 28 entries have an empty `l1` field.

## How to continue / contribute

Follow the hard constraints in `CLAUDE.md`:

1. Mermaid uses the `%%{init}%%` header, never YAML frontmatter.
2. Diagrams are PNGs from the `mmdc` CLI, embedded with `<img>`; never an inline mermaid `div`.
3. Mermaid node IDs start with a letter (`S1_1`, `NodeA`), never `1.1` or `2.3`.
4. Arrows are `-->` only (not `--gt` or `--&gt;`).
5. Write an Excel wiki link only after an HTTP 200 and an `assets/img` check (the Excel tracker is not in the repo).
6. Push **all** L1 and L2 index pages after every process (counts and lists are hand-maintained in the HTML).
7. Push `.deploy` as the final single commit.
8. Never push `processes.json`.

Also: keep IDs as `<L1>-<L2>-<NN>`, lower-case in paths; add new processes as `<L1>/<l2-slug>/<pid>.html`, update the L2 and L1 indexes, the home sidebar and counts, and `search-index.json` (URL form `/Car-Rental-Wiki/<l1>/<l2>/<pid>.html`). Open a pull request rather than pushing to `main`; a push to `main` triggers a Pages deployment.

Possible next steps: commit the generator and diagram sources (or document where they live), add EA diagrams to the search index, and add a link/ID validator.

## Related repositories

Casino-Wiki, Travel-Agency-Wiki and Airport-Process-Wiki follow the same L1 to L4 model and a similar look. Car-Rental-Wiki and Travel-Agency-Wiki use flat `<pid>.html` process files and have no status badges; Casino-Wiki and Airport-Process-Wiki use a folder per process with `index.html`. Car-Rental-Wiki keeps its EA pages in `ea/` rather than `ea-diagrams/`. Casino-Wiki is the only one of the four without a deploy workflow.
