# Twiggy Genie — Development Rules

1. Build the frontend first against mock data; do not build backend functionality until explicitly asked.
2. Use reusable React components and clean folder organization.
3. Apply responsive design targeting desktop, tablet, and mobile breakpoints.
4. Use Lucide React icons for all iconography.
5. Never use paid libraries, paid APIs, or paid hosting; free tiers only.
6. Do not introduce unnecessary dependencies.
7. Do not rewrite existing working files unnecessarily; make the smallest change that satisfies the task.
8. Complete only the specific task given; do not expand scope on your own.
9. After every task, report: files created or modified, commands to run, and how to test the result.
10. Do not proceed to the next task automatically; stop and wait for the user.
11. Never leave broken imports, placeholder pages, or console errors.
12. Ask the user before making major architectural changes (folder structure overhauls, state-management additions, new services or dependencies beyond the approved stack).
13. Treat the phase plan in `product.md` as authoritative; phases start only on explicit request.
14. Never commit secrets: `.env` files are git-ignored; commit only `.env.example` files.
