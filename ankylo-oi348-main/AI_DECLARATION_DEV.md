# AI Use Declaration: Development Phase

**Project:** Ankylo (OI348 group project)
**Group members:** Cameron Barr, Keegan Jappie, Budrrudien Hoosain, Ethan Levitt

This declaration summarises the AI Use Log (`AI_LOG.md`) in this repository for the Development phase. The log also contains the Analysis and Design phase entries, which match the declaration in our Analysis and Design submission.

## What we used AI for

We used AI tools only as a support. Across the group, the uses recorded in the log were:

- understanding concepts (React state, props, `useEffect`, Express routers, SQL, Git branching and merging)
- suggesting approaches, which we then wrote, adapted and tested ourselves
- debugging, including merge conflicts and set-up problems on our own machines
- routine boilerplate and presentational MUI styling (for example setup imports, repeated route patterns, table and card layouts)
- improving the clarity of text and code comments
- generating sample data for `server/seed.js`

## What we did not use AI for

We did not use AI to author the requirements specification, the UML diagrams, the ERD or the wireframes. The application logic (validation, balance rules, budget calculations, tag handling and filtering, and the API routes) was written by group members, with AI limited to explanations, suggested approaches and debugging as described in the log. The process writeup (`PROCESS.md`) was written by the group.

## Use by member

| Member | Tool(s) | How it was used (see `AI_LOG.md` for each dated entry) |
| --- | --- | --- |
| Cameron | ChatGPT (GPT-6) | Explanations of React structure, services and `useEffect`; MUI styling guidance for the sidebar and app bar; approaches for the Budgets page (loading data from the API, calculating monthly and category spending, progress bars, limit dialogs); debugging an unused-state warning and a 404 for months without a budget; Git merge commands. Wrote the Budgets page code himself. |
| Keegan | Claude (claude.ai chat, claude-sonnet-5-5) | Explanations of props, controlled inputs, `find`/`map` and `useEffect`; outlines and boilerplate for the Accounts and Goals components, which he completed himself; debugging after merges; worked MUI examples; study and planning aids that are not project deliverables. |
| Budrrudien | Gemini (gemini-2.5-flash) | Guidance on React state patterns, promise error handling, dialog state, filtering archived records, MUI menus and tables, and the service layer for tags and categories; review and debugging of `Tags.jsx` and `Categories.jsx`; Git and set-up troubleshooting. He wrote the Tags and Categories code himself, with fixes applied independently. |
| Ethan | Claude (Cowork, claude-opus-5-5 and claude-sonnet-5-5) | Explanations (Express, MUI theming); debugging and checking `schema.sql` syntax against the ERD; duplicating his own route patterns across tables; setup boilerplate and presentational MUI styling (Dashboard, Transactions, Transfers layout, confirm dialog); approaches and examples for the tag handlers and spending donut, typed and tested by him; merge and Git troubleshooting for the group; sample data he used for `server/seed.js`; and help with the README, the backend deviations and code comments, all reviewed and edited by him. |

## Responsibility

Every member can explain and justify the parts of the project they worked on, including any code that an AI tool helped write.

## Signatures

By typing our names below we confirm that this declaration is accurate and matches `AI_LOG.md`.

| Name | Signature | Date |
| --- | --- | --- |
| Keegan | K.Jappie | 2026-10-23 |
| Cameron Barr | C.Barr | 2026-10-23 |
| Budrrudien | Budrrudien Hoosain | 2026-10-23 |
| Ethan Levitt | Ethan Levitt | 2026-10-23 |
