# React File Explorer

A small, clean file explorer built with React. It shows a folder tree on the left and file content on the right. You can open files, create folders/files, rename, delete, search, and drag items into folders. Changes are saved to your browser locally. ✨

## Quick start

1. Install
   ```bash
   npm install
   ```
2. Start
   ```bash
   npm start
   ```
3. Open
   - Visit http://localhost:3000

If PowerShell blocks npm on Windows, run this once per session:
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

## What you can do

- Expand/collapse folders 📁
- Open and read file content 📄
- Create new file or folder
- Rename items
- Delete files/folders
- Search by name (filters tree as you type)
- Drag and drop any item onto a folder to move it
- Auto-saves to localStorage

## How to test the features

- Expand/collapse: click the folder icon
- Open file: click a file name and see its content on the right
- Create: click the + on a folder, choose File or Folder
- Rename: click the ✏️ then type and unfocus the input
- Delete: click the 🗑️
- Search: type in the top search box and watch the tree filter
- Drag & drop: drag any item and drop it on a folder; it will move
- Refresh the page to confirm data persists

## Tech

- React + Hooks
- Redux Toolkit
- Tailwind CSS
- HTML5 Drag & Drop
- localStorage

## Notes

- To reset data, clear the `files_structure_v1` key in localStorage.
- Keep it simple and enjoy exploring. 🙂
# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More
