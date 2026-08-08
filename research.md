```markdown
# Technical Research & Architecture Decisions

## 1. State Management & Data Persistence Architecture

### Research Problem
Client-side web applications often lose state upon page reload or tab closure. SessionStorage provides temporary data holding, whereas LocalStorage offers persistent key-value storage within the user's browser.

### Solution & Rationale
`LocalStorage` was chosen for client-side persistence without external backend dependencies.
- **Serialization:** JavaScript objects/arrays are converted into JSON strings via `JSON.stringify()` prior to storage.
- **Deserialization:** Upon application initialization, `JSON.parse()` reads stored strings back into native JS array objects. Fallback default (`|| []`) prevents runtime null pointer exceptions.

## 2. DOM Manipulation & Rendering Strategy

### Research Problem
Direct manual updates to individual HTML elements during deletions or category filtering often lead to DOM desynchronization, ghost elements, or calculation mismatches.

### Solution & Rationale
Implemented a **Single Source of Truth (SSOT)** pattern using a centralized `saveAndRender()` function.
1. **Mutation:** Any create or delete operation mutates the primary `expenses` array.
2. **Storage Sync:** Array serialized to `localStorage`.
3. **DOM Flush & Re-render:** `renderExpenses()` completely clears `#expenseList.innerHTML`, filters array items based on active UI selections, rebuilds `<li>` components programmatically, and recalculates the aggregate total.

## 3. UI/UX Design System & Micro-Interactions

### Research Problem
Static dashboards lack visual feedback during user actions (hovering, deleting, typing).

### Solution & Rationale
- **Visual Hierarchy:** Applied high-contrast border-left indicators (`border-left: 5px solid #8b5cf6`) to establish item grouping.
- **Affordance & Micro-Interactions:** 
  - `transform: translateX(6px)` with `transition: all 0.25s ease` creates subtle physical movement on hover, signaling clickability.
  - Contextual color changes on the Delete button (`#fef2f2` to `#ef4444`) provide explicit feedback for destructive operations.
3. testing.md
Markdown


# Quality Assurance & Test Case Matrix

## Manual Test Cases

| Test Case ID | Test Scenario | Steps to Execute | Expected Result | Pass / Fail |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Add Valid Expense | 1. Enter "Biryani" in Title<br>2. Enter "250" in Amount<br>3. Select "Food"<br>4. Click "Add Expense" | Item renders in `#expenseList` with purple left border; total updates to `PKR 250.00`; form resets. | **PASS** |
| **TC-02** | Validation Check | 1. Leave Title blank<br>2. Click "Add Expense" | Browser validation prevents form submission (`required` attribute prompt). | **PASS** |
| **TC-03** | LocalStorage Persistence | 1. Add 2 items<br>2. Refresh browser tab (F5) | Items and calculated total persist accurately after page reload. | **PASS** |
| **TC-04** | Category Filtering | 1. Add items under "Food" and "Travel"<br>2. Change Filter dropdown to "Food" | Only "Food" items display; total recalculates for visible items only. | **PASS** |
| **TC-05** | Delete Expense | 1. Click "Delete" button on an expense item | Item is removed from DOM, array, and LocalStorage; running total decreases. | **PASS** |
| **TC-06** | Responsive Hover State | 1. Hover cursor over list card<br>2. Hover over Delete button | Card translates +6px right; Delete button changes background to dark red. | **PASS** |

## Browser Compatibility

- **Google Chrome v120+**: Fully Functional
- **Microsoft Edge v120+**: Fully Functional
- **Mozilla Firefox v121+**: Fully Functional