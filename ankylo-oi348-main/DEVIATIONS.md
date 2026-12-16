# Deviations from the Specification

Format: - Area, Deviation, Reason

- Transfers, Transfers cannot be edited or deleted; a mistake is corrected with a reversing transfer. Reason: Keeps the balance history auditable and both account balances consistent.

- Database, PGlite (Postgres) used instead of SQLite. Reason: The lecturer allowed PGlite on 12 Oct; it is used in the class demos.

- Schema, Primary keys are named `id` instead of `account_id`, `transaction_id` etc.; foreign keys keep the `<table>_id` names. Reason: The frontend started on json-server, which requires `id`; kept consistent across all tables.

- Schema, `tinyint(1)` became `BOOLEAN` and `decimal` became `NUMERIC`. Reason: Postgres has no tinyint; these are the equivalent types.

- Schema, `Account.type` is NOT NULL, although the ERD marks it nullable. Reason: Business rule BR01 requires every account to have a type; the ERD and BR01 contradicted each other.

- Schema, Added CHECK and UNIQUE rules not shown in the ERD (amounts above 0, month 1-12, transfer source different from destination, unique tag names). Reason: Enforces the business rules in the database as well as the frontend.

- Categories, A category's type (income/expense) cannot be changed after it is created. Reason: Changing it would flip the sign of past transactions and make the stored account balances wrong.

- Database, Added a `monthly_budgets` table (overall monthly spending limit) that is not in the ERD, plus month scrolling on the Budgets page. Reason: The Budgets wireframe shows a monthly overview total, but the ERD had nowhere to store it; month scrolling is an extra feature.

- Categories, Categories have their own sidebar page instead of the "Add Category" tile on the Budgets wireframe. Reason: Categories were the only core entity without their own page, and the Budgets page only shows expense categories.

- Transfers, A transfer is refused if the source account does not have enough money (checked in the form and on the server). Reason: Stops an account going negative through a transfer; this rule was not in the business rules.

- Transactions, The transaction list can only be filtered by tag, not by date range, account, category or keyword (F4, View Transaction use case, Transactions wireframe search bar and date filter). Reason: Time; the tag filter was built first because it is the main feature of the Tags module (F10).

- Budgets and Dashboard, Budget and category totals are calculated in React from the fetched data instead of with SQL aggregation on the server (P3, P4). Reason: Simpler to build and test, and fast at our data size; the figures are still calculated live (R3).

- Budgets, There is no warning when spending is nearing a budget limit, and no warning after saving a transaction (View Budget use case, activity diagram "Display budget warning"). Only exceeding a limit is shown, in red with "over budget" text. Reason: Time; showing an exceeded budget covers the main need.

- Tags, Tags cannot be renamed in the app (Edit Tag use case), although the backend supports it (PUT /api/tags/:id). Reason: Time.

- Tags, New tags are created in the tag manager, not while tagging a transaction, and the tag input does not autocomplete (Attach Tag use case, U7). Tag names are unique in the database, but the check is case-sensitive, so "Holiday" and "holiday" can both exist. Reason: Tags are picked from a list of existing tags, which limits near-duplicates (the goal of U7), and the database rejects an exact duplicate name.

- Transactions, A description is required, although BR07 says it is optional. Reason: The brief, F3 and the Add Transaction use case all require a description; BR07 contradicted them.

- Goals, A goal links to exactly one account, although BR16 says "one or more accounts". Reason: Follows F8, the Create Goal use case and the ERD; BR16 contradicted them.

- Accounts, Account types are current, savings and cash; there is no credit card type (F1 motivation, wireframes). Reason: Credit card balances run negative, which our balance and transfer rules do not handle.

- Accounts, The search bar, Account Distribution table and "connect new account" tile from the Accounts wireframe were not built. Reason: Scope; the account cards and net worth total show the same information.

- Goals, The "Total Savings Goal Progress" chart from the Goals wireframe was not built; each goal has its own progress bar. Reason: Scope.

- Goals, A goal shows "Behind" only once its target date has passed, not based on how fast it is progressing (Track Goal use case). Reason: Simpler rule that still gives a clear status.

- Usability, An empty section shows a short message (e.g. "No budgets set for this month") instead of a "get started" prompt (U2). Reason: Time; the seed data means the app is never empty in normal use.

- Usability, Only deleting and archiving ask for confirmation; creating and editing records apply immediately (U1). Removing a budget limit also applies immediately. Reason: Creating and editing should be quick, so confirmation is only asked when something is deleted or archived.

- Accounts and Categories, Accounts and categories can only be archived, never deleted, even when they have no transactions (F1, F2, BR02, BR06). Archived records are hidden and cannot be restored in the app. Reason: Archiving keeps past transactions, budgets and goals linked to a valid record, and one archive flow was simpler to build and test than a separate delete for unused records.
