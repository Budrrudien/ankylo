# AI Use Log

Format: - Date, Member, Tool (version): what it was used for. Outcome: one line.

## Analysis and Design phase

Exact dates were not recorded during this phase, so these entries cover the whole phase. They match the AI Use Declaration in our Analysis and Design submission.

- 2026-08-13 to 2026-09-04, Cameron, ChatGPT (GPT-6): Asked for a rough idea and template of what to include in our requirements specification. Outcome: Requirements specification template used as a starting structure; content written by the group.

- 2026-08-13 to 2026-09-04, Cameron, ChatGPT (GPT-6): Used AI to remove the background of our logo and help create the logo. Outcome: Logo used in the Analysis and Design submission.

- 2026-08-13 to 2026-09-04, Cameron, ChatGPT (GPT-6): Asked for examples of typical business rules included in a requirements specification. Outcome: Guidance on what business rules usually look like; our business rules written by the group.

- 2026-08-13 to 2026-09-04, Cameron, ChatGPT (GPT-6): Asked for a reminder of what the include and exclude lines mean in a use case diagram, and what a class diagram must contain (multiplicity, primary keys, foreign keys). Outcome: Concepts clarified before drawing our own diagrams.

- 2026-08-13 to 2026-09-04, Keegan, Claude (claude.ai chat, claude-sonnet-5-5): Used AI to cross-check our documents for discrepancies, such as mismatched attribute names, missing or inconsistent use cases, and undocumented relationships between entities. Outcome: Inconsistencies flagged and fixed by the group.

- 2026-08-13 to 2026-09-04, Keegan, Claude (claude.ai chat, claude-sonnet-5-5): Used AI only to generate a blank structural template for the Use Cases document (Actor / Use Case Name / Use Case Description columns and subsystem groupings taken from our own Requirements Specification). Outcome: Template used; use case content written by the group.

- 2026-08-13 to 2026-09-04, Budrrudien, Gemini (gemini-2.5-flash): Asked for ideas on wireframe styles and the types of buttons users prefer for a smooth user experience. Outcome: Ideas considered when designing our own wireframes.

- 2026-08-13 to 2026-09-04, Budrrudien, Gemini (gemini-2.5-flash): Asked for examples of bank accounts, categories, tags and graph ideas, and the general information an app like ours should display. Outcome: Ideas used to inform the wireframe content.

- 2026-08-13 to 2026-09-04, Budrrudien, Gemini (gemini-2.5-flash): Used AI to help with colour selection for the wireframe buttons and guidance on when too much colour is used. Outcome: Colour choices refined in our wireframes.

- 2026-08-13 to 2026-09-04, Budrrudien, Gemini (gemini-2.5-flash): Asked AI to check our activity diagram for errors and correct formatting. Outcome: Activity diagram checked and corrected by me.

- 2026-08-13 to 2026-09-04, Ethan, Claude (Cowork, claude-sonnet-5-5): Used AI to check consistency between our UML, ERD and wording across the assignment, flagging inconsistencies against our FURPS+ design decisions (for example "deleting" vs "archiving"); it also flagged adding the brief's constraints to FURPS+ as additional constraints (DC1, DC2, DC3). Outcome: Inconsistencies fixed by the group; DC1-DC3 added.

- 2026-08-13 to 2026-09-04, Ethan, Gemini (Google Docs built-in): Used Gemini in Google Docs to help format the colours, sections, tables and headings of our document for a consistent look. Outcome: Formatting only; no content written.

## Development phase

- 2026-09-29, Ethan, Claude (Cowork, claude-opus-5-5): Created the empty client/db.json, the empty placeholder page files in client/src/pages/, and the table layouts in DEVIATIONS.md and AI_LOG.md. Outcome: Setup boilerplate only; no application logic.

- 2026-10-01, Ethan, Claude (Cowork, claude-opus-5-5): Used AI to help assist me with a .gitignore. Outcome: .gitignore added; dependencies and build files kept out of Git.

- 2026-10-01, Ethan, Claude (Cowork, claude-opus-5-5): Used AI to help me build placeholder json data values until db is set-up (in the mean time). Outcome: client/db.json sample data used with json-server until the backend exists.

- 2026-10-01, Ethan, Claude (Cowork, claude-opus-5-5): Used AI to make a Git_Workflow_Guide to help group members figure out how git branching and merging works (unrelated to the actual project deliverables). Outcome: Git_Workflow_Guide.md shared with the group; not a project deliverable.

- 2026-10-06, Ethan, Claude (Cowork, claude-opus-5-5): Used AI for advice on setting up the MUI component library: which packages to install, and the boilerplate imports and setup. Outcome: MUI installed and set up in main.jsx (merged in PR #6).

- 2026-10-10, Ethan, Claude (Cowork, claude-opus-5-5): Used AI to review and debug TransactionForm.jsx and Transactions.jsx. Fixed small bugs in the edit wiring (handler parameter name, a .map typo, a duplicate Delete button, switching onSubmit between add and edit) at my request. Outcome: Add, edit and delete on the Transactions page debugged.

- 2026-10-12, Ethan, Claude (Cowork, claude-opus-5-5): Used AI to assist with resolving merge problems between branches (package.json conflicts, lost @fontsource/roboto line, broken main.jsx render call). Outcome: Conflicts resolved; app runs again on main.

- 2026-10-12, Ethan, Claude (Cowork, claude-opus-5-5): Used AI to explain MUI theming and help set up client/src/theme.js (createTheme with background colour, border radius and button text style) wrapped in ThemeProvider in main.jsx. Outcome: Shared app styling lives in one theme file that all pages use.

- 2026-10-13, Ethan, Claude (Cowork, claude-opus-5-5): Used AI to check server/schema.sql against our ERD. I wrote the schema; AI fixed the syntax errors at my request (VARHAR typo, trailing/missing commas, missing semicolon, renamed account to accounts, NOT NULL on transaction description). Outcome: All 8 tables create in PGlite; schema matches the ERD apart from logged deviations.

- 2026-10-14, Ethan, Claude (Cowork, claude-opus-5-5): Used AI to explain Express routers, URL parameters and SELECT queries, and also to explain how to write good code comments and to suggest comments for the files in the server folder (index.js, db.js, routes/accounts.js), which I reviewed and added. Outcome: Accounts GET routes work (all, by id, 404 for a missing id); server files are commented.

- 2026-10-14, Ethan, Claude (Cowork, claude-opus-5-5): Used AI to duplicate my accounts.js GET routes for the other tables (categories, transactions, budgets, goals, tags, transaction_tags, transfers) changing only the table name, sort order and messages. Outcome: All GET routes return the seeded data; tested every route.

- 2026-10-15, Ethan, Claude (Cowork, claude-opus-5-5): Used AI to assist with building the server/requests/transactions.http request file to help me test my routes. Outcome: Transaction routes can be tested from VS Code with the REST Client extension.

- 2026-10-15, Ethan, Claude (Cowork, claude-opus-5-5): Used AI to duplicate my transaction route pattern into create/edit/delete routes for accounts, categories, budgets, goals, tags and transaction tags, add a JSON error handler in index.js, and write matching .http test files. Outcome: All routes tested (valid input, 400 for bad input or duplicates, 404 for missing ids).

- 2026-10-15, Ethan, Claude (Cowork, claude-opus-5-5): Used AI to draft the backend entries in DEVIATIONS.md and parts of the README (API overview), which I reviewed and edited. Outcome: Deviations are documented and the project can be installed and run from the README.

- 2026-10-20, Ethan, Claude (Cowork, claude-sonnet-5-5): Used AI to help write the presentational MUI layout for the Dashboard and to double check it compared to the Figma wireframe Outcome: Dashboard follows the wireframe layout without adding a chart library.

- 2026-10-20, Ethan, Claude (Cowork, claude-sonnet-5-5): Used AI to help debug the Dashboard (missing MUI imports, props not destructured so the button crashed, a lint error from reassigning a variable inside .map, card spacing). Helped find small fixes to Dashboard.jsx (moving the Budgets card, removing the duplicate Accounts table, fixing the props). Outcome: Dashboard renders, the Add Transaction button switches page, and lint passes.

- 2026-10-20, Ethan, Claude (Cowork, claude-sonnet-5-5): Used AI to guide me through building the Monthly Spending donut without a chart library: draw a circle with a CSS conic-gradient background, put a smaller circle on top to make the hole, and work out each slice's start and end percentage from the category totals. Claude helped guide my code and I implemented it in Dashboard.jsx. Outcome: the donut and its legend show this month's spending per category and match the Transactions page.

- 2026-10-20, Ethan, Claude (Cowork, claude-sonnet-5-5): Used AI to explain approaches for the Transactions summary cards (total expenses, total income and top expense category), reusing the filter-and-reduce pattern from my Dashboard, and to help with the MUI styling of the cards. I typed the logic into Transactions.jsx and checked the totals against the seed data and the table. Outcome: the cards match the list and update when I add, edit or delete a transaction.

- 2026-10-20, Ethan, Claude (Cowork, claude-sonnet-5-5): Used AI to help write the visual MUI styling for the Transactions page (summary card layout, Transaction History card with grey header row and bold text) and the black header button in ButtonAppBar. Outcome: the page follows the wireframe more closely and expenses and income show red and green.

- 2026-10-20 to 2026-10-22, Ethan, Claude (Cowork, claude-sonnet-5-5): Used AI to help plan and run the group's merges into main: written merge guides for each member, test merges of teammates' branches in a separate copy of the repo to find conflicts before merging, and troubleshooting for Git and set-up problems on teammates' machines (OneDrive folder locks, a stuck index.lock, stale checkouts, a PGlite start-up error, PowerShell blocking npm). The merge guides are working documents and are not part of the project deliverables. Outcome: Tags, Categories, Accounts, Goals and Transfers merged into main with each member's authorship kept, and merged by members.

- 2026-10-20, Ethan, Claude (Cowork, claude-sonnet-5-5): Used AI to help build the tags feature on the Transactions page. AI suggested the approach and examples for the tag handlers (saving and removing tag links, loading tags and links, and a tagsFor helper). I typed the code into Transactions.jsx myself, tested it, and can explain it. Outcome: tags show as chips in the table and save on add and edit.

- 2026-10-20, Ethan, Claude (Cowork, claude-sonnet-5-5): Used AI to repair Budd's feature/Tags branch after an accidental commit deleted files (git revert, merge with main, and conflict resolution commands that I ran myself). Budd had written his tag management code inside Transactions.jsx, which would have overwritten my Transactions page, so AI moved that code, unchanged, out of the Transactions page into a separate Tags.jsx page, and I kept my own version of Transactions.jsx. AI also helped write the Categories page wiring (add, rename and archive through the API, with a Dialog form). I reviewed both, tested the Tags and Categories pages, can explain the code, and committed it with Budd as co-author. Outcome: Tags and Categories pages merged to main.

- 2026-10-20, Ethan, Claude (Cowork, claude-sonnet-5-5): Used AI to assist me with the Filter by tag feature on the Transactions page. AI suggested approaches and showed examples for the selected-tag state and the filter using .some(), which I chose, contextualized, typed and tested, and AI applied the presentational MUI part (the Transaction History header row with the Filter by tag dropdown) at my request. Outcome: the table can be filtered by tag, "All tags" resets it, and the totals are unchanged.

- 2026-10-21, Ethan, Claude (Cowork, claude-sonnet-5-5): Used AI to identify and help fix errors left after merging Keegan's feature/accounts-goals into main: leftover merge conflict markers in App.jsx, Sidebar.jsx and AI_LOG.md, services that sent partial records to PUT routes that need the full record, and account types that did not match the database (current, savings, cash). AI applied these small fixes to the files at my request, and I tested the app and committed them. Outcome: main compiles again and Accounts and Goals work with the Express API.

- 2026-10-21, Ethan, Claude (Cowork, claude-sonnet-5-5): Used AI to help with the Transfers feature on the Accounts page. AI wrote the boilerplate at my request: services/transfers.js, the TransferHistory table, the TransferForm layout and fields, and the popup wiring in Accounts.jsx. AI also suggested approaches for this, which I typed in myself, and tested: the validate function and handleSubmit in TransferForm.jsx (following my own TransactionForm pattern), handleTransferAdded in Accounts.jsx, and the insufficient-funds check in the POST /api/transfers route. Outcome: Move Money opens a transfer popup, the Accounts page shows a transfer history table, and both balances update without a reload.

- 2026-10-21, Ethan, Claude (Cowork, claude-sonnet-5-5): Asked AI to move the TagManager panel above the Transactions table and shrink it (smaller cards, text and spacing), which AI applied to Transactions.jsx and TagManager.jsx at my request. Outcome: the tag panel is compact, and a long transaction list no longer pushes it off the page.

- 2026-09-30, Keegan, Claude (claude.ai chat, claude-sonnet-5-5): Used AI to help me get started on my Accounts section. It explained how to run the client, how our Git branching works, and how props, filter, map and key work. It also heloed me with understanding the flow for the first Account.jsx and Accounts.jsx, which I typed in. Outcome: dev server running on my own branch, and I wrote AccountList.jsx myself.

- 2026-10-01 to 2026-10-06, Keegan, Claude (claude.ai chat, claude-sonnet-5-5): Used AI to help me with the add-account form. It explained controlled inputs, submit handling, dropdowns, number inputs and validation, and gave me an outline of AccountForm.jsx with blanks for me to fill in. Outcome: I wrote the state, the handlers, the validation and addAccount myself. It checked what I pasted and pointed out bugs (a prop I forgot to receive, an empty-name check that never ran, and dropdown values that did not match), and I fixed them.

- 2026-10-07, Keegan, Claude (claude.ai chat, claude-sonnet-5-5): Used AI to help me with archive, edit, the empty state and amount formatting. It explained how to change one item in state without editing the old array, and gave me starter code for the archive button and the edit-form markup in Account.jsx. Outcome: I wrote archiveAccount, handleSave, the empty-state message in AccountList.jsx and formatAmount.js myself.

- 2026-10-07 to 2026-10-10, Keegan, Claude (claude.ai chat, claude-sonnet-5-5): Used AI to help me build the Goals frontend. It explained how to look up a linked account with find and how to calculate progress, gave me a skeleton for Goals.jsx, and suggested the three status names (Complete, On-track, Behind). Outcome: I wrote GoalList, Goal (percentage, status, edit, delete), the GoalForm logic and validation, and the add, delete and update functions. It pointed out two flaws in my code (negative or zero targets, and Complete being based on a rounded percentage), and I fixed both.

- 2026-10-08 to 2026-10-14, Keegan, Claude (claude.ai chat, claude-sonnet-5-5): Used AI to help me understand service files and to compare db.json with my field names, which showed the server uses snake_case. Outcome: I wrote services/accounts.js. Its review caught that my create and update sent my names to the server and that update used put, which would wipe fields. I fixed this with toServer and patch.

- 2026-10-13 to 2026-10-14, Keegan, Claude (claude.ai chat, claude-sonnet-5-5): Used AI to help me debug problems after merging with my team. It diagnosed a missing @mui/material package (fixed with npm install), an app bar I had put inside Account.jsx instead of the page, leftover merge code in Accounts.jsx, and a stopped dev server. Outcome: I made the fixes myself.

- 2026-10-14 to 2026-10-20, Keegan, Claude (claude.ai chat, claude-sonnet-5-5): Used AI to help me connect my pages to the server. It explained useEffect and saving to the server before updating the screen. Outcome: I wrote services/goals.js and changed both pages to load with useEffect and to add, archive, edit and delete through the service functions, with a catch on each call. It reviewed each function and pointed out missing and leftover code, which I fixed.

- 2026-10-20 to 2026-10-21, Keegan, Claude (claude.ai chat, claude-sonnet-5-5): Used AI to help me with MUI styling. It gave me worked examples of Card, Typography, TextField, Dialog and LinearProgress, and helped me diagnose a date-label overlap and a git lock file. Outcome: I applied the components to the account and goal cards, both forms and both pages, and kept my own logic.

- 2026-10-13 to 2026-10-22, Keegan, Claude (claude.ai chat, claude-sonnet-5-5): Used AI to produce study and planning aids: two guides that explain my code, a schedule spreadsheet, a progress message to my team, and drafts of this log. Outcome: personal learning aids only. None of them are project deliverables.
- 2026-10-18, Budrrudien, Gemini (gemini-2.5-flash): Consulted AI for guidance on state management patterns in React, focusing on initial data fetching with useEffect and handling promise rejection. Outcome: Received recommendation to structure useEffect with catch blocks; wrote tag fetching logic manually.

- 2026-10-19, Budrrudien, Gemini (gemini-2.5-flash): Asked AI for logical strategies to manage item creation and deletion, including input validation and array state updates. Outcome: Received guidance on guard clauses and immutability; coded tag creation validation and deletion filtering independently.

- 2026-10-20, Budrrudien, Gemini (gemini-2.5-flash): Used AI for guidance on managing anchor element states and stopping event propagation in MUI components. Outcome: Received architectural tips for floating menus; implemented event listeners and menu handlers manually.

- 2026-10-20, Budrrudien, Gemini (gemini-2.5-flash): Consulted AI on layout structure using MUI containers and calculating hex color opacity for tag styling. Outcome: Received advice on responsive card grids and hex alpha channels; authored CSS and JSX layout code directly.

- 2026-10-21, Budrrudien, Gemini (gemini-2.5-flash): Used AI to review and debug the completed Tags.jsx file for syntax errors, missing imports, and logic bugs. Outcome: AI checked code structure and confirmed logic soundness; applied minor bug fixes independently.

- 2026-10-18, Budrrudien, Gemini (gemini-2.5-flash): Consulted AI on state initialization patterns for React table views, specifically handling initial dataset loads with useEffect. Outcome: Received conceptual fetch workflow advice; authored category state initialization manually.

- 2026-10-18, Budrrudien, Gemini (gemini-2.5-flash): Asked AI for suggestions on error handling patterns during asynchronous API category calls. Outcome: Received recommendation for promise catch handling; added error logging manually.

- 2026-10-19, Budrrudien, Gemini (gemini-2.5-flash): Used AI for guidance on managing dual-purpose dialog state (handling both create and edit modes in one modal). Outcome: Received modal state pattern recommendations; implemented handleOpenAdd and handleOpenEdit state switches independently.

- 2026-10-19, Budrrudien, Gemini (gemini-2.5-flash): Consulted AI on array mapping techniques to update modified items in React component state. Outcome: Received logic suggestions for functional state updates; coded the .map() update logic manually.

- 2026-10-19, Budrrudien, Gemini (gemini-2.5-flash): Asked AI for logical strategies regarding foreign key integrity when removing categories referenced by past transactions. Outcome: Received recommendation to use soft archiving over deletion; authored handleArchive implementation directly.

- 2026-10-20, Budrrudien, Gemini (gemini-2.5-flash): Used AI for conceptual guidance on state filtering to separate active records from archived records in the view. Outcome: Received pattern advice for view filtering; wrote activeCategories filter logic manually.

- 2026-10-20, Budrrudien, Gemini (gemini-2.5-flash): Consulted AI on MUI Table, TableHead, and TableBody component layout structure and styling options. Outcome: Received layout component recommendations; constructed table structure and styling independently.

- 2026-10-20, Budrrudien, Gemini (gemini-2.5-flash): Asked AI for recommendations on conditional table row rendering for empty datasets. Outcome: Received suggestion for conditional empty state rows; authored fall-back table cell rendering manually.

- 2026-10-21, Budrrudien, Gemini (gemini-2.5-flash): Consulted AI on field immutability patterns in forms to prevent altering historical transaction types. Outcome: Received recommendation to freeze type field on edit; manually added disabled prop logic to selects.

- 2026-10-21, Budrrudien, Gemini (gemini-2.5-flash): Used AI to review and debug the completed Categories.jsx file for syntax errors, missing imports, and state wiring issues. Outcome: Received feedback on code validity and verified state logic correctness independently.

- 2026-10-22, Ethan, Claude (Cowork, claude-opus-5-5): Used AI to test the running app against the API and to generate realistic sample data for server/seed.js to help bulk out seed data for previous months budgets. Outcome: every page has sample data to show, including past months on the Budgets page.

- 2026-10-21, Budrrudien, Gemini (gemini-2.5-flash): Consulted AI on end-to-end alignment between frontend form fields (budgetLimit) and backend SQLite/PostgreSQL database schemas (budget_limit). Outcome: Received recommendations for SQL query field alias mapping and request payload destructuring; updated server/routes/categories.js and services/categories.js.

- 2026-10-21, Budrrudien, Gemini (gemini-2.5-flash): Used AI for guidance on structuring an Express PUT endpoint to support soft-archiving (is_archived: true) alongside standard update operations. Outcome: Received SQL COALESCE and boolean parsing strategies; authored update and archiving route handlers in server/routes/categories.js.

- 2026-10-21, Budrrudien, Gemini (gemini-2.5-flash): Consulted AI on implementing an incremental build plan for Budgets.jsx featuring Material UI components (Grid, Card, LinearProgress). Outcome: Received step-by-step modular implementation guidelines; constructed category spending cards, custom limit progress bars, and over-budget threshold styling.

- 2026-10-21, Budrrudien, Gemini (gemini-2.5-flash): Asked AI for assistance on context menu popover positioning (Menu, MenuItem) and anchor element targeting in Material UI. Outcome: Received architectural tips for event event.currentTarget anchor binding; wired up three-dot menu options and deletion confirm modals independently.

- 2026-10-21, Budrrudien, Gemini (gemini-2.5-flash): Consulted AI on service layer abstraction using Axios for tags and categories (services/tags.js, services/categories.js). Outcome: Received recommendations for clean async/await service wrappers and JSDoc annotations; authored HTTP service calls manually.

- 2026-10-22, Budrrudien, Gemini (gemini-2.5-flash): Asked AI for troubleshooting guidance regarding Git merge conflicts, untracked file checkouts, and local dev server setup across separate client and server subdirectories. Outcome: Received step-by-step terminal execution instructions for git stash, npm dependencies, and Vite/Express dual-server orchestration.

- 2026-10-22, Ethan, Claude (Cowork, claude-opus-5-5): Used AI to find and remove leftover json-server code and unused page files; I tested every page afterwards. Also ran a quick debug on the Budgets page, service & carry-forward route, and also wrote the MUI boilerplate to help replace the browser confirm boxes with an MUI styled ConfirmDialog. Outcome: the app runs on the Express API only, with styled confirm boxes.

- 2026-09-29, Cameron, ChatGPT (GPT-6): Discussed the React application structure and how the Budgets page connects to App.jsx. Outcome: Guidance on component organisation and integrating the page into the application.

- 2026-09-30, Cameron, ChatGPT (GPT-6): Asked for help with React components and application structure while developing the sidebar and page layout. Outcome: Explanations of component responsibilities and how shared components can be organised.

- 2026-10-01, Cameron, ChatGPT (GPT-6): Worked on the Budgets page structure and asked for help understanding the React code. Outcome: Guidance on implementing the page structure and understanding the component code.

- 2026-10-06, Cameron, ChatGPT (GPT-6): Asked about MUI components, sidebar styling, AppBar styling and organising shared interface components. Outcome: Explanations and code guidance for styling and structuring the sidebar and header.

- 2026-10-09, Cameron, ChatGPT (GPT-6): Asked how to style the application's AppBar, including colours, layout and MUI styling properties. Outcome: Guidance on MUI component styling and layout.

- 2026-10-11, Cameron, ChatGPT (GPT-6): Continued working on the shared header and page layout. Outcome: Guidance on integrating reusable interface components.

- 2026-10-12, Cameron, ChatGPT (GPT-6): Asked about structuring the sidebar and AppBar across application pages and whether shared components should be included in App.jsx or individual pages. Outcome: Guidance on component reuse and shared layout structure.

- 2026-10-13, Cameron, ChatGPT (GPT-6): Asked about the static sidebar, the ButtonAppBar component and page layout. Outcome: Explanations of component placement, props and layout behaviour.

- 2026-10-15, Cameron, ChatGPT (GPT-6): Worked on connecting the Budgets page to service files and loading data from the backend. Outcome: Guidance on service functions, API requests and React useEffect.

- 2026-10-16, Cameron, ChatGPT (GPT-6): Continued working on frontend/backend integration and the Budgets page data structure. Outcome: Assistance understanding how frontend services retrieve and use application data.

- 2026-10-19, Cameron, ChatGPT (GPT-6): Asked how to approach switching the Budgets page from dummy data to the backend API for monthly and category budgets. Outcome: Explained which endpoints to call and how to load budgets and transactions; I wrote the integration myself.

- 2026-10-19, Cameron, ChatGPT (GPT-6): Asked how monthly spending could be calculated from transactions for the monthly overview and category displays. Outcome: Explained the approach (filtering transactions by month and category and summing them); I wrote the calculations myself.

- 2026-10-20, Cameron, ChatGPT (GPT-6): Asked how to show budget progress as percentages and progress bars, and how to structure the dialogs for setting and editing limits. Outcome: Explained the approach and MUI components to use; I wrote the calculation logic and dialogs myself.

- 2026-10-21, Cameron, ChatGPT (GPT-6): Asked whether the unused loading state and associated useEffect code should be removed. Outcome: Explained when state is necessary and recommended removing unused state if it does not control the interface.

- 2026-10-21, Cameron, ChatGPT (GPT-6): Asked why a 404 Not Found error appeared when selecting a month without a saved budget. Outcome: Explained the backend's missing-budget response and how the frontend could handle it.

- 2026-10-21, Cameron, ChatGPT (GPT-6): Asked how to merge main into the working branch and then how to merge the working branch into main. Outcome: Provided Git commands for fetching, merging, switching branches and pushing changes.

- 2026-10-23, Ethan, Claude (Cowork, claude-sonnet-5-5): Helped write the README updates, identify the backend deviations and helped identify and suggest for gaps in my code comments. Also helped move the deviations document from Google Docs (which the group wrote together) to DEVIATIONS.md. The group reviewed all of it to ensure it accurately reflected the Google Docs we all wrote strictly by hand. Outcome: documentation and comments only, no code changes.

- 2026-10-23, Cameron, Claude (Cowork, claude-sonnet-5-5), used by Ethan on Cameron's behalf: Helped identify and suggest for gaps in the code comments for Budgets.jsx and ButtonAppBar.jsx, committed under Cameron's name because he was editing the project video. Ethan reviewed them. Outcome: comments only, no code changes.
