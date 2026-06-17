# Spice Store — E-Commerce Management System

DBMS Lab CQI Activity (Spring 2025) — CSE-403L

## Problem Statement
Small spice retailers often manage inventory, orders, and customers manually
(paper ledgers or spreadsheets), leading to stock errors, lost orders, and no
customer order history. This system digitizes a spice store's catalog,
inventory, cart, and order workflow end to end.

## Tech Stack
- **Backend:** Node.js + Express
- **Database:** MySQL (mysql2)
- **Views:** EJS + Bootstrap 5 (server-rendered, no separate frontend build)
- **Auth:** express-session + bcrypt password hashing
- **Validation:** express-validator

Justification: MySQL enforces relational integrity (FKs, CHECK constraints)
needed for orders/inventory consistency. Express + EJS keeps the stack small,
open-source, and easy to run/deploy without a separate API/SPA build step —
appropriate for a lab-scoped CRUD app.

## Entities / Schema (3NF)
- `users` (customer/admin, role-based access)
- `categories`
- `products` (FK -> categories)
- `cart_items` (FK -> users, products)
- `orders` (FK -> users)
- `order_items` (FK -> orders, products)

See `db/schema.sql` for full DDL with keys, constraints, and indexes.

## Setup
1. `cp .env.example .env` and fill in your MySQL credentials.
2. Create the database and tables:
   ```
   mysql -u root -p < db/schema.sql
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Seed sample data (categories, products, admin user):
   ```
   npm run seed
   ```
5. Run the app:
   ```
   npm start
   ```
   Visit http://localhost:3000

## Demo Accounts
- Admin: `admin@spicestore.com` / `Admin@123`
- Customer: register a new account via the UI.

## Features
- Customer: browse/search/filter products by category, cart, checkout, order
  history with status tracking.
- Admin: full CRUD on products and categories, view all orders, update order
  status.
- Security: bcrypt password hashing, session-based auth, role-based route
  guards, server-side input validation, parameterized SQL queries.
- Data integrity: stock decremented atomically inside a DB transaction at
  checkout; FK constraints prevent orphaned records.

## Future Improvements
- Product images upload instead of URL field
- Payment gateway integration
- Customer reviews/ratings
- Pagination for large catalogs
