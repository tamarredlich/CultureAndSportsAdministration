# Product Requirements Document (PRD)

## Culture & Sports Administration – Grants Management & Search System

### 1. Overview & Objective
An internal open-source web application for the Ministry of Culture and Sports designed to manage, search, and analyze grant/support requests. The system enables ministry staff to locate grant applications via structured filters or natural language queries, review application statuses and details, and save common search configurations for quick reuse.

### 2. Target Users
* **Ministry Employees:** Internal staff responsible for locating grant applications, tracking application statuses across domains and years, and running recurring searches efficiently.

### 3. Functional Requirements

#### 3.1 Structured Grant Search & Filtering
Users must be able to filter support requests using any combination of the following criteria:
* **Applicant Organization Type (`organizationType`):** `עמותה` (Non-profit), `רשות מקומית` (Local Authority), `אגודה` (Association), `מוסד תרבות` (Cultural Institution)
* **Support Domain (`domain`):** `תרבות` (Culture), `ספורט` (Sports), `מוזיאונים` (Museums), `ספריות` (Libraries)
* **Request Status (`status`):** `הוגשה` (Submitted), `בבדיקה` (Under Review), `אושרה` (Approved), `נדחתה` (Rejected)
* **Support Year (`year`):** Selectable from a predefined list of years (e.g., `2023`–`2025`)

**Capabilities:**
* Execute search combining any subset of active filters.
* Reset all active filters to view all requests.

#### 3.2 Free-Text Query (Natural Language Search)
* Users can enter a free-text query in Hebrew (e.g., *"הצג בקשות שאושרו לעמותות בספורט ב-2025"*).
* The system parses the free-text input into structured search parameters (`organizationType`, `domain`, `status`, `year`).
* The extracted parameters are applied to filter the grant requests and displayed clearly to the user alongside the results.
* The translation mechanism supports an interchangeable provider architecture (LLM API, keyword/rule-based parser, or mock implementation).

#### 3.3 Results View
* Display matching grant requests in a structured, readable table including key fields (e.g., Request Number, Organization Name, Organization Type, Domain, Status, Support Year, Requested Amount).
* Provide clear UI feedback for loading states, empty result sets, and errors.

#### 3.4 Saved Queries
* **Save Query:** Users can save the currently active filter criteria under a custom label.
* **View & Execute:** Users can view a list of saved queries and apply any saved query with a single click to immediately load its filters and results.
* **Delete Query:** Users can remove saved queries they no longer need.

### 4. System Architecture & Technical Scope
* **Backend:** RESTful API structured in separated layers (`Controllers`, `Services`, `Data Access / Repositories`) with request validation and centralized error handling.
* **Database:** Persistent storage containing grant/support request records and saved user queries, initialized with seed data.
* **Frontend:** Responsive single-page web interface supporting Hebrew (RTL) layout, integrating the filter controls, free-text search bar, results table, and saved queries management.
* **Boundaries:** Focused on core search, natural language query parsing, and saved searches; excludes multi-tenant ministry isolation, dynamic metadata engines, and complex role-based access control.