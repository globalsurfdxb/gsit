// utils/environment.ts

export const getEnvironment = () => {
  if (typeof window === "undefined") {
    return process.env.NODE_ENV;
  }

  const hostname = window.location.hostname;

  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return "localhost:3000";
  }

  if (hostname === "https://gsit-pink.vercel.app/" || hostname === "https://gsit-pink.vercel.app/") {
    return "https://gsit-pink.vercel.app/";
  }

  return "unknown";
};