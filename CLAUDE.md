# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React application bootstrapped with Create React App (CRA). It uses React 19.2.0 and is configured with the standard CRA tooling including webpack, Babel, and Jest.

## Development Commands

- `npm start` - Start development server at http://localhost:3000 with hot reload
- `npm test` - Run tests in interactive watch mode
- `npm run build` - Create production build in `build/` folder
- `npm run eject` - Eject from CRA (irreversible, exposes all configuration)

## Architecture

**Entry Point**: `src/index.js` creates the React root and renders `<App />` wrapped in `<React.StrictMode>`

**Main Component**: `src/App.js` is the root application component

**Testing**: Uses Jest and React Testing Library (@testing-library/react, @testing-library/jest-dom, @testing-library/user-event). Test setup is in `src/setupTests.js`.

**Build System**: Standard Create React App configuration with react-scripts 5.0.1. All webpack, Babel, and ESLint configs are abstracted by CRA.

**Linting**: ESLint configured via package.json with "react-app" and "react-app/jest" presets.