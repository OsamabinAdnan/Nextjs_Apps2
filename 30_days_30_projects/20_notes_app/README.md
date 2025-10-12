# Notes App

This is a simple yet elegant Notes App built with Next.js and TypeScript. It allows users to create, edit, and delete notes, with all data persistently stored in the browser's local storage. The app features a clean, modern interface with smooth animations and a captivating 3D background.

## App Screenshot

![App Screenshot](public/App_Screenshot.png)

## Features

- **Create, Read, Update, Delete (CRUD):** Full functionality to manage your notes.
- **Persistent Storage:** Notes are saved in the browser's local storage, so you never lose your data.
- **Rich Animations:** Smooth and engaging animations powered by Framer Motion.
- **3D Background:** An interactive 3D background created with Spline.
- **Responsive Design:** The app is fully responsive and works on all screen sizes.
- **Custom Hooks:** A custom `useLocalStorage` hook to manage data persistence.

## Components Used

The app is built using a combination of custom and reusable UI components:

- **`NotesApp`:** The main component that orchestrates the entire application.
- **`useLocalStorage`:** A custom hook for state management with local storage.
- **UI Components:**
  - `Button`: For all interactive actions.
  - `Label`: For form field labels.
  - `FilePenIcon`, `TrashIcon`: Icons for editing and deleting notes.
  - `Spline`: For rendering the 3D background.
  - `motion`: For animations.

## How to Use

1. **Add a Note:**
   - Enter a title and content in the input fields.
   - Click the "Add Note" button.

2. **Edit a Note:**
   - Click the pencil icon on the note you want to edit.
   - The note's content will populate the input fields.
   - Make your changes and click the "Update Note" button.

3. **Delete a Note:**
   - Click the trash icon on the note you want to delete.

## File Structure

```
.
├── components
│   ├── Default_Notes.ts
│   ├── Notes.tsx
│   └── ui
│       ├── alert-dialog.tsx
│       ├── avatar.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── checkbox.tsx
│       ├── dialog.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── select.tsx
│       ├── spinner.tsx
│       └── textarea.tsx
├── lib
│   └── utils.ts
└── public
    ├── App_Screenshot.png
    ├── file.svg
    ├── globe.svg
    ├── next.svg
    ├── vercel.svg
    └── window.svg
```
