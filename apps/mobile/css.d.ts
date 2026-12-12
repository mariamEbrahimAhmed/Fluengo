// Lets TypeScript accept `import '@/global.css'` (NativeWind) on a fresh clone,
// before Expo has generated expo-env.d.ts.
declare module '*.css';
