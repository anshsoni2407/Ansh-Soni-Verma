# Code Standards and Application Flow

## Architecture

The application follows a feature-first structure. A page section owns its section-specific markup and imports only the shared UI pieces it needs.

```text
main.jsx
  -> App.jsx
      -> layout/Header
      -> features/Hero
      -> features/About
      -> features/Skills
      -> features/Experience
      -> features/Projects
      -> features/Contact
      -> layout/Footer
```

## Runtime flow

1. `main.jsx` mounts `App` in React strict mode and loads `index.css`.
2. `App` owns cross-page UI state: mobile-menu visibility and theme state.
3. `useTheme` selects a saved theme from local storage, or falls back to the operating-system preference. It applies the selected theme through `data-theme` on the HTML element.
4. `Header` receives callbacks from `App`. Navigation calls `scrollToSection`, which smoothly scrolls to the requested section and closes the mobile menu.
5. Each feature reads display content from `data/resume.js`; components should not hard-code portfolio data where an existing data object is appropriate.
6. `Contact` owns only its local submission confirmation state.

## Folder responsibilities

- `components/ui`: small, reusable visual primitives such as `Button`, `Card`, and `SectionTitle`.
- `components/layout`: site-wide structural components such as the header and footer.
- `features`: independently readable page sections. Do not place unrelated features in the same folder.
- `data`: static portfolio content. Keep this separate from rendering logic.
- `hooks`: reusable stateful behavior.
- `constants`: non-content application constants, such as navigation items.
- `utils`: pure helper functions with no JSX or React state.

## Code conventions

- Use PascalCase for React components and component filenames.
- Use camelCase for functions, variables, hooks, and props.
- Prefer named event handlers (for example `handleSubmit`) when the logic is more than a short callback.
- Keep a component focused on one responsibility. Extract a reusable piece when it is used in more than one feature.
- Import order: React and external packages, internal components, then data/constants/utilities.
- Use semantic HTML, labelled form controls, descriptive `aria-label` values, and keyboard-accessible controls.
- Use the shared CSS tokens in `index.css` for colors and surfaces. Do not introduce arbitrary inline colors.
- Avoid adding dependencies when CSS or the current React toolchain can solve the problem cleanly.

## Adding a section

1. Create `src/features/<feature-name>/<FeatureName>.jsx`.
2. Add the section ID and label to `src/constants/navigation.js` if it belongs in navigation.
3. Add editable content to `src/data/resume.js`.
4. Compose the feature in `App.jsx`.
5. Add focused styles to `index.css`, including responsive rules and reduced-motion-safe behavior when relevant.
6. Run `npm run build` before submitting changes.
