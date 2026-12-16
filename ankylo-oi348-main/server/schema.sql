-- Ankylo database schema (PGlite / Postgres), mapped from the ERD in the design document. This schema is used to create the database tables and relationships for the Ankylo application.

CREATE TABLE IF NOT EXISTS accounts (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(255) NOT NULL, -- current, savings or cash
    current_balance NUMERIC(19, 2) NOT NULL DEFAULT 0.00, -- 3NF exception stored on purpose and updated by the server
    is_archived BOOLEAN NOT NULL DEFAULT false,
    created_at DATE DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE, -- no two categories with the same name
    type VARCHAR(255) NOT NULL CHECK (type IN ('income', 'expense')),
    is_archived BOOLEAN NOT NULL DEFAULT false
);

CREATE TABLE IF NOT EXISTS transactions (
    id SERIAL PRIMARY KEY,
    date DATE NOT NULL,
    amount NUMERIC(19, 2) NOT NULL CHECK (amount > 0),
    description VARCHAR(255) NOT NULL,
    account_id INT NOT NULL REFERENCES accounts(id),
    category_id INT NOT NULL REFERENCES categories(id)
);

CREATE TABLE IF NOT EXISTS budgets (
    id SERIAL PRIMARY KEY,
    category_id INT NOT NULL REFERENCES categories(id),
    period_month INTEGER NOT NULL CHECK (period_month BETWEEN 1 AND 12),
    period_year INTEGER NOT NULL CHECK (period_year >= 2000),
    amount_limit NUMERIC(19, 2) NOT NULL CHECK (amount_limit > 0),
    UNIQUE (category_id, period_month, period_year) -- one budget per category per month/year
);

CREATE TABLE IF NOT EXISTS monthly_budgets (
    id SERIAL PRIMARY KEY,
    period_month INTEGER NOT NULL CHECK (period_month BETWEEN 1 AND 12),
    period_year INTEGER NOT NULL CHECK (period_year >= 2000),
    amount_limit NUMERIC(19, 2) NOT NULL CHECK (amount_limit > 0),
    UNIQUE (period_month, period_year)
);

CREATE TABLE IF NOT EXISTS goals (
    id SERIAL PRIMARY KEY,
    account_id INT NOT NULL REFERENCES accounts(id),
    name VARCHAR(255) NOT NULL,
    target_amount NUMERIC(19, 2) NOT NULL CHECK (target_amount > 0),
    target_date DATE NOT NULL
);

CREATE TABLE IF NOT EXISTS tags (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    color VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS transaction_tags (
    transaction_id INT NOT NULL REFERENCES transactions(id) ON DELETE CASCADE,
    tag_id INT NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
    PRIMARY KEY (transaction_id, tag_id)
);

CREATE TABLE IF NOT EXISTS transfers (
    id SERIAL PRIMARY KEY,
    date DATE NOT NULL,
    amount NUMERIC(19, 2) NOT NULL CHECK (amount > 0),
    description VARCHAR(255) NOT NULL,
    source_account_id INT NOT NULL REFERENCES accounts(id),
    destination_account_id INT NOT NULL REFERENCES accounts(id),
    CHECK (source_account_id <> destination_account_id) -- avoids transfering to same account
);



