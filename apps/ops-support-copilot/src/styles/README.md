# Frontend styles

The global entry point is `index.scss`, imported once from `pages/_app.tsx`.
It composes the SMACSS layers:

- `base/`: element defaults and browser normalization
- `layout/`: page structure classes, prefixed with `l-`
- `modules/`: reusable components, prefixed with `c-`
- `state/`: state helpers, prefixed with `is-`
- `theme/`: shared design tokens

Use the MUI theme in `theme.ts` for Material UI components. For page-specific
styles, keep using a colocated SCSS module and name classes with BEM, for example
`.dashboard`, `.dashboard__metric`, and `.dashboard__metric--warning`.
