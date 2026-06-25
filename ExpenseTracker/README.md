# MMKV Expense Tracker

A React Native Expense Tracker app that uses **MMKV** for high-performance local storage.

## Why MMKV?

MMKV is a key-value storage framework developed by Tencent, designed to be a faster, more efficient alternative to AsyncStorage. In this app, MMKV replaces traditional storage mechanisms to provide:

- **Blazing fast read/write** — MMKV uses mmap and protobuf encoding, making it significantly faster than AsyncStorage.
- **Synchronous API** — No callback hell. Get and set values instantly without async/await.
- **Native performance** — Runs on JSI (JavaScript Interface) in React Native, delivering near-native speed.
- **Low memory footprint** — Optimized for mobile with minimal overhead.

## How MMKV Is Used

The storage layer is isolated in `src/storage/storage.tsx`, keeping the UI clean and the persistence logic reusable.

```tsx
import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV();

export function getUserName(): string {
  return storage.getString('user_name') || '';
}

export function saveUserName(name: string): void {
  storage.set('user_name', name);
}
```

This app stores:
- `user_name` — The user's profile name
- `user_budget` — The monthly budget amount

Both values are saved synchronously and loaded instantly on app launch.

## Screenshot

> Add a screenshot of your app here.
> <img width="427" height="947" alt="image" src="https://github.com/user-attachments/assets/705c4a57-3a14-4d8c-985e-cd25e40f4a3d" />


## Getting Started

\`\`\`sh
# Install dependencies
npm install

# Run on Android
npm run android

# Run on iOS
npm run ios
\`\`\`

## Dependencies

- [react-native-mmkv](https://github.com/mrousavy/react-native-mmkv)
- React Native 0.86+

## License

MIT
