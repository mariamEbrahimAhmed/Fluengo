@AGENTS.md

# Fluengo Mobile (Expo)

## Structure

- `src/app/`: Expo Router screens (`_layout.tsx` defines navigators)
- `src/components/`, `src/hooks/`, `src/constants/theme.ts`: shared UI, theme colours and fonts
- Import alias `@/*` → `src/*`

## Commands (run in `apps/mobile`)

```bash
npx expo install <package>   # add packages this way, it picks SDK-compatible versions
npx expo start               # or `pnpm dev:mobile` from the root
pnpm lint
npx tsc --noEmit
```

## Rules

- **Don't repeat yourself.** Before writing UI, check `src/components/` for an existing component or section and reuse it. When the same markup, style or logic appears twice, extract it into a shared component or hook rather than copying it.
- **Always localize.** No hardcoded user-facing text in components or screens: every string (labels, buttons, placeholders, errors, accessibility labels) goes through i18next: `const { t } = useTranslation()` then `t('section.key')`. Keys live in `src/i18n/locales/<lang>.json` (English is the source of truth and is type-checked); add every new key to every language file. Setup is in `src/i18n/index.ts`, loaded once in `src/app/_layout.tsx`.
- This app lives in a pnpm workspace: the root `.npmrc` sets `node-linker=hoisted`, which Metro needs. Don't change it.
- Only `EXPO_PUBLIC_*` env vars reach the app. The API base URL is `EXPO_PUBLIC_API_URL`.
- On a physical device `localhost` is the phone, not your Mac: use the Mac's LAN IP in `.env` when testing on a device.
- Build UI with `ThemedText` / `ThemedView` so light and dark mode work.
- **Style layout with NativeWind classes, never numbers.** Spacing, sizes and radius come from the Tailwind scale (`gap-2` = 8, `p-6` = 24, `h-13` = 52, `rounded-md`): no `StyleSheet.create` with `padding: 24`, `gap: 8` and the like, and no numeric spacing in `style` props. 1rem is 16pt (`font-size: 16px` in `src/global.css`); don't remove it or every size shrinks by 12.5%. Use an arbitrary value (`h-[46px]`) only when Figma gives a size that is off the scale, and `Spacing` from `theme.ts` only where a class can't reach (animated styles).
- Done means: `lint` and `tsc --noEmit` pass.
