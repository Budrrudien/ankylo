# Ankylo: Process Writeup

## 1. How the work was organised

We met and worked during our practicals, where we assigned work to each other and checked in twice a week. Outside of the practicals we communicated over a group chat, held calls, and met in person when a piece of work needed us to collaborate.

Each member was given two features to focus on and wrote their own service files for them. Cameron also built the sidebar navigation, and Ethan designed the database schema and the backend.

We used GitHub with a branch for every feature, and created new branches for chores and additional features. We never committed straight to main; all changes went in through pull requests. Each of us opened pull requests for our own branches, and Ethan reviewed and merged most of them and resolved the merge conflicts.

| Member | Lead role | Features built |
| --- | --- | --- |
| Cameron | Project Coordinator | Budgets (overall monthly limit, category limits, scrolling between months); shared sidebar and top bar layout |
| Keegan | Business Analyst | Accounts (add, edit, archive, net worth); Goals (add, edit, delete, progress towards target) |
| Budrrudien | UX Lead | Tags (create, delete, colours); Categories page layout and services |
| Ethan | Lead Developer | Express + PGlite backend (schema, routes, seed); Transactions (with tags and tag filter); Dashboard; Transfers; MUI theme; merging and integration |

## 2. Timeline of the main activities

| Date(s) | Activity |
| --- | --- |
| 13 – 25 Aug | Repo created; roles assigned and tasks split for the Analysis and Design phase |
| Late Aug – 4 Sep | Requirements (FURPS+), UML diagrams, ERD and wireframes |
| 4 Sep | Analysis and Design submission |
| 29 Sep – 1 Oct | React + Vite app set up with a placeholder page per module; first feature branches |
| 5 – 10 Oct | MUI added; pages built on json-server sample data |
| 12 Oct | Shared app shell (sidebar, theme, top bar); deadline moved to 23 Oct |
| 13 – 15 Oct | Express + PGlite backend: schema, routes, seed, README |
| 15 – 21 Oct | Each page switched from json-server to the API |
| 19 – 21 Oct | Main features completed on the API: budget limits and month scrolling, Dashboard, tags and the tag filter, transfers on the Accounts page |
| 20 – 21 Oct | Feature branches merged into main, followed by post-merge fixes |
| 22 Oct | Seed data and clean-up; AI log, deviations, process writeup and AI declaration |
| 23 Oct | Development submission (Git bundle and recorded video) |

## 3. Key decisions

| Decision | Date | Why |
| --- | --- | --- |
| Transfers cannot be edited or deleted | 5 Oct | A transfer changes two balances, so editing one later could leave them wrong. We decided that a mistake is corrected with a reverse transfer rather than an edit or deletion, so the history stays traceable and the data stays consistent. |
| MUI as the component library | 6 Oct | MUI gave us ready-made tables, dialogs, forms and buttons, so the four of us could get a consistent look quickly and easily. It is also widely used and built for React. We chose it over Tailwind because Tailwind only provides styling classes, so we would have had to build each of those components ourselves, and it would have been harder to keep our styling consistent across the four of us. |
| PGlite instead of SQLite | 12 Oct | PGlite was chosen over SQLite because it is what the class demos used. PGlite runs a Postgres database inside our Node server and stores it locally, so there was no separate database to install. |
| Shared sidebar and top bar in `App.jsx` | 12 Oct | Each page had its own copy at first. Moving them into one place meant every page looked and navigated the same way. |
| Category type fixed after creation | 15 Oct | This is deliberate: switching a category between income and expense would flip the sign of every past transaction in it and make the stored balances wrong. |
| Separate `monthly_budgets` table for an overall monthly limit | 19 Oct | The overall monthly limit is not tied to a specific category, so it could not go in the `budgets` table. We added a new table that stores one overall limit per month. |
| Categories get their own page | 20 Oct | The wireframe originally had an "Add category" tile on Budgets. Categories also needed their own naming and archiving, so it made more sense to give them their own page. |
| Tags managed on the Transactions page | 20 Oct | Tags only exist to label transactions, so creating them next to the transaction list, together with the tag filter, keeps everything in one place. |
| Transfers on the Accounts page, cannot exceed the source balance | 21 Oct | Transfers move money between accounts, so they sit on the Accounts page. The balance check stops an account going negative and is enforced in both the form and the API. |

## 4. What changed over the project

We started the project on 13 August. Our original plan was to build the frontend against json-server and then replace it with an Express and SQLite backend. Three design changes mattered most in building the application. First, we used PGlite (Postgres) instead of SQLite, because the lecturer allowed it on 12 October and it is used in the class demos. Second, we moved categories and tags off the Budgets page shown in the wireframe: categories got their own page, and tags are managed on the Transactions page next to the tag filter. Third, we left credit cards out of the account types, because their balances run negative and our balance and transfer rules do not handle that. Smaller changes, such as filtering transactions only by tag and calculating budget totals in React instead of with SQL, are listed with their reasons in [DEVIATIONS.md](DEVIATIONS.md).

## 5. Reflection

Throughout the practical sessions, our team communicated efficiently and stayed aligned on where we stood and what needed to be done next. By dividing roles according to each member's strengths, we had a structured workflow from the start. Agreeing on our Figma wireframes and the Material UI design system early gave us a clear blueprint for the project, which kept the frontend consistent across all modules. We also kept our functional requirements, database schema and UML models aligned with each other.

Looking back, we would make a few technical and workflow changes in future projects. First, we would set up the backend API and database much earlier, so the frontend could connect to real data right away instead of mock data. Second, we would improve our Git habits by merging smaller feature branches more often and using clear, descriptive commit messages. Finally, we would avoid keeping project repositories in cloud-synced folders like OneDrive, to prevent file locks, sync errors and database problems during development.
