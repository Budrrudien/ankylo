# Legend — Source column

- **Brief Requirement** — mandatory core, explicitly stated in the OI348 specification document.
- **Optional Requirement** — named as a possible optional module in the specification; the team chose to build it.
- **Design Decision** — the team's own choice, not mandated or named by the brief.

---

## F — Functional Requirements

### Account Management

| # | Requirement | Motivation / Justification | Source |
|---|---|---|---|
| F1 | Users can create, view, update and delete one or more accounts, each with a name, a type and a balance. | Core entity named in the brief: "one or more accounts" (Current / Savings Account) (Cash / Credit Card) | Brief Requirement |

### Categories

| # | Requirement | Motivation / Justification | Source |
|---|---|---|---|
| F2 | Users can create, view, update, and delete income and expense categories, and organise them as they see fit. | Explicit: "categories for income and expenditure, organised as you see fit" | Brief Requirement |

### Transaction Management

| # | Requirement | Motivation / Justification | Source |
|---|---|---|---|
| F3 | Users can create, view, update, and delete transactions, each capturing a date, amount, account, category, and description. | Explicit: "income and expenditure records, each with date, amount, account, category, description" | Brief Requirement |
| F4 | Users can filter the transaction list by either: date range, account, category, or keywords. | Added so that the transaction list stays usable once it holds a large volume of different entries. | Design Decision |

### Budgets

| # | Requirement | Motivation / Justification | Source |
|---|---|---|---|
| F5 | Users are able to set a budget limit per category and view their planned versus actual spending within that category. | Explicit: "simple budgets set against categories, with views to compare planned vs actual spending." | Brief Requirement |

### Dashboard / Summary

| # | Requirement | Motivation / Justification | Source |
|---|---|---|---|
| F6 | The system presents a dashboard summary showing: account balances, net position, and spending broken down by categories. | Explicit: "Your system must present a useful summary at a glance." | Brief Requirement |

### Goals

| # | Requirement | Motivation / Justification | Source |
|---|---|---|---|
| F7 | Users can create, view, update, and delete a savings goal which has a: name, target amount, target date, linked accounts, and see their progress toward it. | Optional module: "savings goals (target an amount by a date, and track progress towards it)." | Optional Requirement |
| F8 | Goal progress is calculated automatically from the linked account's balance versus the target goal amount. | Chosen way to track goal progress (linking to specified account balance, rather than separate manual entries). | Design Decision |

### Tags

| # | Requirement | Motivation / Justification | Source |
|---|---|---|---|
| F9 | Users can create free-form tags and attach any number of them to any transaction. | Optional Module: "tags or labels on transactions, for cross-category analysis" | Optional Requirement |
| F10 | Users can filter, or view transactions by tag. | Brief: "cross-category analysis" meaning tags should be filterable across all categories. | Optional Requirement |

### Transfers

| # | Requirement | Motivation / Justification | Source |
|---|---|---|---|
| F11 | Users can record a transfer of funds between two of their own accounts. | Optional Module: "transfers between accounts" | Optional Requirement |
| F12 | A transfer will update both accounts' balances, BUT if edited or deleted it is seen as a single linked event, not two independent transactions. | Team's design choice for how a transfer should behave, distinct from a normal transaction. | Design Decision |

---

## U — Usability Requirements

### Core

| # | Requirement | Motivation / Justification | Source |
|---|---|---|---|
| U1 | Account, category, transaction, and budget changes MUST require obvious confirmation before applying. | Prevents accidental loss or alteration of financial records that the user did not intend to change. | Design Decision |
| U2 | A new, empty account should prompt the user towards a first action to "get started" instead of showing a blank screen. | Avoids a dead-end; first-run experience. | Design Decision |
| U3 | Amount fields must be formatted and validated when inputted. | Prevents incorrect financial data reaching the backend database. | Design Decision |
| U4 | The system must be clearly structured and easy to navigate. | The brief states styling is entirely open; our team is choosing to prioritise clarity for a first-timer, inexperienced budgeting audience. | Design Decision |
| U5 | Adding a new transaction must be achievable in <= 3 interactions from the home page. | Transactions are the most frequent action; therefore the team chose this threshold to keep entry as fast and accurate as possible. | Design Decision |

### Goals

| # | Requirement | Motivation / Justification | Source |
|---|---|---|---|
| U6 | Goal progress must be shown as a visual indicator (bar or percentage) plus a text stating "on-track" / "behind" status. | Accessibility — the status must not depend on colour perception alone. | Design Decision |

### Tags

| # | Requirement | Motivation / Justification | Source |
|---|---|---|---|
| U7 | Tag input must autocomplete against existing tags to avoid near-duplicates ("Holiday" vs "holiday"). | Prevents fragmented data that would break tag-based filtering. | Design Decision |

### Transfers

| # | Requirement | Motivation / Justification | Source |
|---|---|---|---|
| U8 | The transfer page/form must be visually distinct from a normal transaction (no category field). | Prevents the user mistaking a transfer for a spending transaction, since it ISN'T income or expense. | Design Decision |

---

## R — Reliability

### Core

| # | Requirement | Motivation / Justification | Source |
|---|---|---|---|
| R1 | Accounts and categories with existing transactions cannot be hard-deleted. The user archives them instead, preserving the historical label/balance on existing transactions. | Prevents loss of historical financial data and broken references in past transactions. | Design Decision |
| R2 | Deleting a transaction is a permanent delete, and immediately recalculates the linked account's balance. | Keeps account balances accurate with the transaction ledger. | Design Decision |
| R3 | Budget "actual" and goal "progress" figures must be computed live from current data. | Incorrect figures would undermine the core purpose of a budgeting app. | Design Decision |
| R4 | Server-side validation must reject invalid data / datatypes (missing fields, non-existent references). | Protects data integrity even if the UI is bypassed or has a bug. | Design Decision |

### Tags

| # | Requirement | Motivation / Justification | Source |
|---|---|---|---|
| R5 | Deleting a tag detaches it from all transactions without deleting the transactions themselves. | A tag is metadata, not financial data. Removing it should not affect the underlying financial record. | Design Decision |

### Transfers

| # | Requirement | Motivation / Justification | Source |
|---|---|---|---|
| R6 | Transfer amounts must never be counted in category income / expense totals or budget figures. | A transfer moves money between the user's own accounts. Counting it would distort budget tracking. | Design Decision |
| R7 | Source and destination account on a transfer must not be the same. | A transfer to the same account is a useless transaction. | Design Decision |

---

## P — Performance

### Core

| # | Requirement | Motivation / Justification | Source |
|---|---|---|---|
| P1 | Dashboard and summary views must load in under ~1 second against a realistically sized dataset (a couple hundred transactions). | The brief states: "summary at a glance." The team set this threshold to make this valid. | Design Decision |
| P2 | The transaction list must stay responsive at said volume without pagination. | Users need to browse their transaction history without lag, and with ease. | Design Decision |
| P3 | Budget and category totals must be computed in SQL aggregation (server-side), not pulled into the frontend and calculated client-side. | Keeps the app responsive as transaction volume continues to grow. | Design Decision |

### Goals & Tags

| # | Requirement | Motivation / Justification | Source |
|---|---|---|---|
| P4 | Goal progress and tag-filtered views must use the same light-weight search approach, avoiding noticeable delays compared to the core views. | Additional modules shouldn't degrade the experience of the base application. | Design Decision |

---

## S — Supportability

### Core

| # | Requirement | Motivation / Justification | Source |
|---|---|---|---|
| S1 | The repository must include a README sufficient to install necessary dependencies, seed the database, and run the application from a clean slate. | Brief states: "Your repository must contain a README that explains how to install dependencies, seed the database, and run the application — for a marker to run it from a clean checkout." | Brief Requirement |
| S2 | Both backend and frontend components must follow a consistent, commented structure. | Brief states: "the final code should be commented, and appropriately structured." | Brief Requirement |
| S3 | The database must be reseedable to a clean demo state before recording the final presentation. | Brief states: "the app must include suitable sample data so that the demo is not shown against an empty database." It will be seeded and documented in the README. | Brief Requirement |

### Goals & Tags

| # | Requirement | Motivation / Justification | Source |
|---|---|---|---|
| S4 | The ERD/class diagrams must document Goal as its own entity linked to Account; and the Tag-Transaction relationship as a many-to-many. | Traces both extensions back to the chosen design principles, not just the code. | Design Decision |

---

## + — Additional Constraints

### Design / Implementation Constraints

| # | Requirement | Motivation / Justification | Source |
|---|---|---|---|
| DC1 | The system must be built using React (frontend), Express (backend) and SQLite (database), all in JavaScript. | Fixed technology stack given by the brief. | Brief Requirement |
| DC2 | The system assumes a single logged-in user. Authentication / log-in is not required. | Brief states: "You are not required to implement authentication; the application may assume a single logged-in user." | Brief Requirement |

### Process Constraints

| # | Requirement | Motivation / Justification | Source |
|---|---|---|---|
| PC1 | AI tools may only be used as a support tool (debugging, understanding concepts, boilerplate, clarity of writing already drafted). AI must NOT author core deliverables. | The Brief's AI Use Policy — undeclared or excessive use is treated as a break of academic integrity. | Brief Requirement |

---

*Note: this Markdown file was generated by getting AI to help convert our own FURPS+ table (written by the team) into .md format, to help keep track of our FURPS in our repository — formatting/conversion assistance only, no content authored by AI.*
