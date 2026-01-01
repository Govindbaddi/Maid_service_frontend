const DEFAULT_USE_MOCK = true;

const rawUseMock = import.meta.env.VITE_USE_MOCK;
export const USE_MOCK = rawUseMock === undefined ? DEFAULT_USE_MOCK : String(rawUseMock) === 'true';

const apiBase = import.meta.env.VITE_API_BASE || '';

const config = {
  apiBase
};

export default config;
