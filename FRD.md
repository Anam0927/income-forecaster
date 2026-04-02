# FRD — Freelance Income Forecasting Web App

## 1. Document Overview

### Product Name

**Freelance Income Forecasting Web App**

### Purpose

Build a web app that helps freelancers with irregular income **input actual income, add expected future invoices, support multiple currencies, and view monthly forecast graphs**.

### Goal

Give freelancers a simple way to answer:

- How much am I likely to make next month?
- What does my income look like over the next 3, 6, and 12 months?
- How do expected invoices affect my projected income?
- What is my forecast in a single base currency if I earn in multiple currencies?
- What is my low / likely / high income scenario?

### Target User

Primary user:

- **Freelancers / consultants / contractors**
- Earn irregular income
- Invoice clients manually
- Often work with multiple clients and multiple currencies
- Want forecasting and visual reporting, **not budgeting/accounting complexity**

---

## 2. Problem Statement

Freelancers often have:

- uneven monthly income
- delayed payments
- multiple clients
- multiple currencies
- no simple tool focused only on **income forecasting**

Existing tools are often:

- too accounting-heavy
- too budgeting-focused
- too generic
- not designed around expected invoices + forecast graphs

This app solves that by focusing only on:

- actual income
- expected invoices
- monthly forecasting
- multi-currency normalization
- visual projections

---

## 3. Product Vision

A lightweight forecasting dashboard where a freelancer can:

1. Add historical income records
2. Add expected future invoices
3. Assign currencies and exchange rates
4. See forecast graphs by month
5. Compare **actual vs expected vs forecast**
6. View conservative, likely, and optimistic projections

---

## 4. Objectives

### Business Objectives

- Create a focused niche tool for freelancers
- Deliver a simple MVP quickly
- Validate demand before expanding into invoicing/accounting
- Potentially monetize via subscription later

### User Objectives

- Save time forecasting income manually
- Reduce uncertainty about future income
- Plan around uneven cash flow
- See clean charts without spreadsheet work

---

## 5. Scope

## In Scope for MVP

- User authentication
- Manual entry of actual income
- Manual entry of expected invoices
- Multi-currency support
- Base currency selection
- Currency conversion for reporting
- Monthly forecast charts
- Low / likely / high scenarios
- Dashboard summary
- Filtering by date range
- Edit/delete income and invoice records
- Simple forecasting logic
- Export CSV

## Out of Scope for MVP

- Full accounting/bookkeeping
- Tax management
- Expense tracking
- Bank integrations
- QuickBooks/Xero sync
- Team collaboration
- Mobile app
- AI chat assistant
- Automated invoice sending
- Payment gateway integrations

---

## 6. User Personas

### Persona 1: Independent Freelancer

- Works with 3–8 clients per year
- Payments vary month to month
- Wants monthly forecast visibility
- Prefers simplicity

### Persona 2: International Contractor

- Paid in USD, GBP, EUR, AED, etc.
- Needs a unified view in one base currency
- Wants to include expected future invoices

### Persona 3: Data-Savvy Solo Consultant

- Wants graphs and scenario-based projections
- Wants forecast confidence bands
- May want to export data to spreadsheets

---

## 7. Functional Requirements

## 7.1 Authentication & User Account

### Features

- Sign up
- Log in
- Log out
- Password reset
- Profile settings

### Requirements

- Users can create an account with email/password
- Users can securely log in
- Users can update profile details
- Users can choose a base currency

---

## 7.2 Income Management

### Actual Income Entry

Users must be able to add historical income records.

#### Fields

- Date received
- Client name
- Description / note
- Amount
- Currency
- Converted base currency value
- Category/tag
- Payment status = received

### Actions

- Create income record
- Edit income record
- Delete income record
- View all income records in table/list form

### Rules

- Amount must be positive
- Currency is required
- Date is required
- Base currency value should be auto-calculated using exchange rate
- User can override exchange rate manually if needed

---

## 7.3 Expected Invoice Management

Users must be able to add future expected invoices manually.

#### Fields

- Client name
- Invoice title/description
- Expected invoice date
- Expected payment date
- Amount
- Currency
- Probability/confidence level
- Status
- Notes

### Status values

- Draft
- Expected
- Sent
- Paid
- Overdue
- Cancelled

### Probability values

- Optional in MVP but recommended:
  - Low
  - Medium
  - High
  - or custom percentage

### Actions

- Add expected invoice
- Edit expected invoice
- Delete expected invoice
- Mark as paid
- Convert expected invoice into actual income

### Rules

- Future invoices should appear in projections
- Paid invoices should move to actual income
- Cancelled invoices should not affect forecast

---

## 7.4 Forecasting Engine

The forecasting engine should generate **monthly forecast values**.

### Inputs

- Historical actual income
- Expected future invoices
- Probability/confidence weights
- Selected forecast horizon
- Base currency
- Manual exchange rates or latest exchange rates

### Forecast Horizons

- 3 months
- 6 months
- 12 months

### Forecast Output

- Forecasted monthly income
- Conservative scenario
- Likely scenario
- Optimistic scenario

### Forecast Model for MVP

Recommended MVP logic:

#### Model A: Deterministic projection

- Sum all expected invoices by month
- Convert to base currency
- Apply probability weighting if enabled

#### Model B: Historical baseline

- Use trailing 3/6/12-month averages from actual income
- Blend with expected future invoices

#### Model C: Scenario bands

- Conservative = only high-confidence invoices + lower historical baseline
- Likely = weighted expected invoices + moving average baseline
- Optimistic = all expected invoices + higher historical trend assumption

### Example Formula

For a month:

- Forecast = weighted expected invoices + baseline recurring/historical income adjustment

This gives practical value without requiring advanced ML in MVP.

---

## 7.5 Dashboard

### Main Dashboard Widgets

- Total actual income this month
- Total actual income YTD
- Total expected invoice value
- Forecast next month
- Forecast next 3 months
- Forecast next 12 months
- Currency summary
- Outstanding expected invoices count

### Graphs

- Monthly actual income trend
- Monthly forecast line
- Actual vs expected vs forecast
- Scenario band chart: low / likely / high

### Filters

- Date range
- Currency
- Client
- Status
- Tag/category

---

## 7.6 Multi-Currency Support

### Requirements

- Support multiple currencies per record
- Let user define one base/reporting currency
- Convert all amounts into base currency for forecasting and charts
- Store:
  - original amount
  - original currency
  - exchange rate used
  - converted amount

### Exchange Rate Options

For MVP:

- Manual rate entry
- Optional automatic daily rate fetch

### Rules

- Historical entries should retain the exchange rate used at the time of entry
- Forecasts should clearly indicate whether they use:
  - locked rate
  - current rate
  - custom rate assumption

---

## 7.7 Reporting & Export

### Reports

- Monthly income summary
- Forecast summary
- Expected invoice pipeline
- Actual vs forecast comparison

### Export

- CSV export for:
  - actual income
  - expected invoices
  - monthly forecast

---

## 8. Non-Functional Requirements

### Performance

- Dashboard should load in under 2 seconds for normal solo-user data volumes
- Forecast generation should complete in under 1 second for typical datasets

### Usability

- Clean and simple UI
- Minimal learning curve
- Designed for solo freelancers, not finance experts

### Security

- Authenticated user data isolation
- Secure password handling
- HTTPS
- Protection against common web vulnerabilities

### Reliability

- No loss of user financial records
- Basic audit fields for create/update timestamps

### Scalability

- MVP designed for solo users
- Architecture should allow future multi-user/team support

---

## 9. User Flows

## 9.1 New User Setup

1. User signs up
2. User selects base currency
3. User lands on onboarding
4. User adds historical income
5. User adds expected invoices
6. User views initial forecast dashboard

## 9.2 Add Actual Income

1. Click “Add Income”
2. Fill form
3. Save
4. Record appears in table and charts update

## 9.3 Add Expected Invoice

1. Click “Add Expected Invoice”
2. Fill form
3. Set confidence/probability
4. Save
5. Invoice appears in pipeline and forecast updates

## 9.4 Mark Invoice as Paid

1. Open expected invoice
2. Click “Mark as Paid”
3. User confirms payment date and final amount
4. Record moves into actual income
5. Dashboard refreshes

---

## 10. Core Screens

### MVP Screens

- Landing page
- Sign up / login
- Onboarding
- Dashboard
- Income list
- Add/edit income form
- Expected invoices list
- Add/edit expected invoice form
- Forecast page
- Settings page

---

## 11. Data Model

## User

- id
- name
- email
- password_hash
- base_currency
- created_at
- updated_at

## IncomeRecord

- id
- user_id
- client_name
- description
- date_received
- amount
- currency
- exchange_rate
- base_amount
- tag
- status
- created_at
- updated_at

## ExpectedInvoice

- id
- user_id
- client_name
- title
- invoice_date
- expected_payment_date
- amount
- currency
- exchange_rate
- base_amount
- probability
- status
- notes
- created_at
- updated_at

## ForecastSnapshot

- id
- user_id
- forecast_month
- conservative_amount
- likely_amount
- optimistic_amount
- created_at

---

## 12. Forecasting Logic Requirements

## MVP Logic

The app should support a transparent forecast model.

### Conservative forecast

- Include only:
  - actual historical baseline
  - high-confidence future invoices
- Discount uncertain invoices heavily

### Likely forecast

- Include:
  - weighted expected invoices
  - rolling historical baseline

### Optimistic forecast

- Include:
  - all future expected invoices
  - upper-end trend assumption

### Optional weighting example

- High confidence = 90–100%
- Medium confidence = 60–75%
- Low confidence = 20–40%

### Monthly forecast algorithm

For each forecast month:

1. Sum probability-weighted invoice amounts due in that month
2. Add historical monthly baseline
3. Convert to base currency
4. Save scenario outputs

---

## 13. Validation Rules

- Required fields cannot be empty
- Currency must be selected
- Amount must be numeric and positive
- Dates must be valid
- Expected payment date cannot be earlier than invoice date
- Paid status requires a payment date
- Deleted records should not appear in active forecasts

---

## 14. Analytics / Success Metrics

### Product Metrics

- Number of users who complete onboarding
- Number of income records created
- Number of expected invoices created
- Weekly active users
- Forecast page usage rate
- CSV export rate

### Quality Metrics

- Forecast generation success rate
- Dashboard load time
- Forecast accuracy over time:
  - compare expected vs actual

---

## 15. MVP Priorities

## Must Have

- Auth
- Actual income entry
- Expected invoice entry
- Multi-currency support
- Base currency reporting
- Monthly forecast graph
- Low/likely/high scenarios
- Dashboard
- CRUD operations

## Should Have

- CSV export
- Probability weighting
- Forecast comparison report
- Exchange rate override

## Could Have

- Auto exchange rate API
- Smart forecast recommendations
- Client-level insights
- Reminder notifications

---

## 16. Suggested Tech Direction

Since you are a full stack React/Node freelancer, a practical stack could be:

### Frontend

- React / Next.js
- Tailwind or shadcn/ui
- Recharts or Chart.js

### Backend

- Node.js / NestJS / Express
- PostgreSQL
- Prisma ORM

### Auth

- NextAuth / Clerk / Supabase Auth

### Hosting

- Vercel for frontend
- Railway / Supabase / Neon for backend/db

### Optional services

- Exchange rate API
- Email service for auth/reset

---

## 17. Risks and Assumptions

### Assumptions

- Users are willing to input data manually
- Simple forecasting is enough for MVP
- Multi-currency support is important
- Users care more about visibility than accounting depth

### Risks

- Forecast accuracy may be questioned if model is too simplistic
- Exchange-rate handling may add complexity
- Users may expect invoice/accounting features over time
- Too many filters/options may make the product feel heavy

---

## 18. Future Enhancements

- Client-specific forecast trends
- Recurring contract templates
- Monte Carlo forecast simulation
- Confidence interval bands
- Bank/accounting integrations
- Mobile app
- AI insights
- Payment reminders
- Forecast accuracy tracking
- Shareable reports

---
