# HNG Invoice Management App

A responsive invoice management application built with React, TypeScript, TailwindCSS, and Vite. This project was developed to satisfy the HNG frontend task requirements for building a fully functional invoice app with CRUD operations, form validation, invoice status workflow, theme switching, filtering, accessibility support, and persistent local storage.

## Overview

The application allows users to:

- Create invoices
- View invoice list and invoice details
- Edit invoices
- Delete invoices with confirmation
- Save invoices as drafts
- Mark pending invoices as paid
- Filter invoices by status
- Toggle between light and dark mode
- Use the app across desktop, tablet, and mobile screen sizes

Invoice data and theme preference are persisted using `localStorage`.

## Live Demo

https://invoice-management-system-eight.vercel.app/

## GitHub Repository

https://github.com/Increaze/invoice-management-system

## Tech Stack

- React
- TypeScript
- TailwindCSS
- Vite
- LocalStorage for persistence

## Core Features Implemented

### 1. CRUD Functionality

Users can:

- Create new invoices through the invoice form
- View invoices in a list and open full invoice details
- Edit existing invoices
- Delete invoices after confirming in a modal

### 2. Form Validation

The form validates the following:

- client name is required
- valid email format is required
- sender and client address fields are required
- invoice date is required
- project description is required
- at least one item must exist
- item name is required
- quantity must be greater than `0`
- price must be greater than `0`

Validation feedback includes:

- inline error messages
- visible error state
- blocked invalid submission

### 3. Invoice Status Workflow

Each invoice can have one of these statuses:

- `draft`
- `pending`
- `paid`

Behavior supported:

- invoices can be saved as draft
- draft invoices can be edited later
- pending invoices can be marked as paid
- paid invoices cannot be reverted to draft

### 4. Filtering

Users can filter invoices by:

- Draft
- Pending
- Paid

The invoice list updates immediately, and the state is shown when the invoice matches the selected filter.

### 5. Theme Toggle

The application supports:

- Light mode
- Dark mode

Theme choice is applied globally and stored in `localStorage` so it persists across reloads.

### 6. Responsive Design

The application is responsive across:

- Mobile: `320px+`
- Tablet: `768px+`
- Desktop: `1024px+`

The list view, detail view, modal, and form drawer adapt to different screen sizes.

### 7. Hover and Interactive States

Interactive elements include hover/focus states for:

- buttons
- invoice cards
- filter controls
- form inputs
- action controls

## Accessibility

Accessibility features implemented include:

- semantic HTML
- proper `<label>` usage for form fields
- real `<button>` elements for actions
- keyboard-navigable modal and drawer
- focus trapping in overlays
- `Escape` key support for closing modal/drawer
- visible focus states
- readable contrast in both light and dark themes

## Project Structure

```bash
src/
  components/
    DeleteModal.tsx
    EmptyState.tsx
    Filter.tsx
    FormField.tsx
    FormSection.tsx
    InvoiceDetailView.tsx
    InvoiceDrawer.tsx
    InvoiceListView.tsx
    SelectField.tsx
    Sidebar.tsx
    StatusBadge.tsx
    icons.tsx
  context/
    ThemeContext.tsx  
  data/
    sampleInvoices.ts
  hooks/
    useBodyLock.ts
    useEscape.ts
    useFocusTrap.ts
  icons/
    logo.svg
    userProfile.svg
  utils/
    classes.ts
    cn.ts
    constants.ts
    invoice.ts
    storage.ts
  App.tsx
  main.tsx
  styles.css
# invoice-management-system
