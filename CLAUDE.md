# Car Rental Process Wiki -- CLAUDE.md

## Project
Hertz Global Holdings process wiki -- 220 processes, 11 L1 domains, GitHub Pages.

## Hard Constraints
1. Mermaid: ALWAYS `%%{init}%%` -- NEVER YAML frontmatter
2. Diagrams: PNG via mmdc CLI -- NEVER inline mermaid div
3. Node IDs: start with letter (S1_1, NodeA) -- NEVER 1.1 or 2.3
4. Arrows: `-->` only -- never --gt or --&gt;
5. Excel: write wiki link ONLY after HTTP 200 + assets/img verify
6. Push ALL L1 + L2 index pages after every process
7. Push .deploy as FINAL single commit
8. processes.json is LOCAL ONLY -- never push

## Resume Command
```bash
python3 scripts/generate_car_rental_wiki.py --start RA-CO-03
```

## EA Diagrams (run last)
```bash
python3 scripts/generate_car_rental_ea_diagrams.py
```
