# Ilé: real estate app (Expo SDK 58, Expo Router, NativeWind 4, Reanimated 4, Supabase)

## Your job
Polish the UI: make it clean, professional and distinctive, with tasteful, smooth animations.
Port Harcourt property listings. Think premium property app, calm and confident, not flashy.
Animation is a core part of this polish, not an extra. Every screen should have at least one considered animation: entrances, press feedback, transitions and loading states. Make them feel unique to Ilé, not generic.

## Do not change (logic I wrote and want to keep)
- src/context/* ****(Auth, Listings, Saved): no changes to state, effects or the values they provide
- src/lib/* (Supabase client, Google sign-in)
- src/data/listings.ts types, except adding optional fields if truly needed
- Supabase queries, router.push calls, route file names and folder structure
- src/app/(tabs)/_layout.tsx: keep NativeTabs (native iOS 26 liquid glass tab bar), only icons or labels may change
- The root src/app/_layout.tsx providers and the contact/[id] formSheet options

## You may change
- src/components/* and the JSX and styling of screens in src/app
- Add new presentational components in src/components
- Add animations with react-native-reanimated (already installed)

## Rules
- Run in Expo Go only. Do not add libraries that need a development build. Ask before installing anything.
- NativeWind className for styling, but expo-image and Animated components need style objects.
- Keep FlatList where it is used (virtualization matters once data grows).
- Animations: 60fps on the UI thread, subtle springs, respect reduce motion (useReducedMotion).
- Work one screen at a time and tell me what you changed before moving on.
- Never touch .env.****