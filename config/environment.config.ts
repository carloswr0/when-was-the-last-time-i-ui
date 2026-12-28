const URL_BACKEND = import.meta.env.VITE_URL_BACKEND;

if (!URL_BACKEND) {
  throw new Error(
    "Missing VITE_URL_BACKEND. Set it in .env.development.local (see .env.development.local.sample) or in your hosting provider, then restart or rebuild.",
  );
}

export const ENVIRONTMENT = {
  URL_BACKEND,
};
