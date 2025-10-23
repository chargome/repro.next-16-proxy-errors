# Reproduction steps

1. Proxy file

- `npm run build && npm run start`
- visit `localhost:3000/throw`
- Error does not get logged via `onRequestError`

2. Middleware file

- rename `proxy.ts` to `middleware.ts`
- `npm run build && npm run start`
- visit `localhost:3000/throw`
- Error gets logged via `onRequestError`
