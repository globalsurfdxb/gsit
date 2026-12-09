import { Dropbox } from "dropbox";
import fetch, { RequestInfo, RequestInit, Response } from "node-fetch";

// Server-only — no NEXT_PUBLIC_ prefix, so these are never inlined into the
// client bundle. This module must only be imported from server code (API
// routes), never from a "use client" component.
// Trim and strip surrounding quotes: values pasted into a hosting dashboard
// (or piped into `vercel env add`) often carry a trailing newline or quotes,
// which Dropbox rejects as invalid_client / invalid_grant.
const cleanEnv = (v?: string) => v?.trim().replace(/^["']|["']$/g, "") || undefined;

const APP_KEY = cleanEnv(process.env.DROPBOX_APP_KEY);
const APP_SECRET = cleanEnv(process.env.DROPBOX_APP_SECRET);
const REFRESH_TOKEN = cleanEnv(process.env.DROPBOX_REFRESH_TOKEN);

// NOTE: do NOT throw here. This runs at module import, and `next build`
// imports every route to collect page data — a missing env var at the top
// level aborts the whole build. We validate lazily inside getAccessToken()
// instead, so only an actual upload fails (and the route returns 500).

interface TokenInfo {
  accessToken: string;
  expiresAt: number;
}

interface TokenResponse {
  access_token?: string;
  expires_in?: number;
  error?: string;
  error_description?: string;
}



let tokenInfo: TokenInfo | null = null;

async function getAccessToken(): Promise<string> {
  if (!APP_KEY || !APP_SECRET || !REFRESH_TOKEN) {
    throw new Error("DROPBOX_APP_KEY, DROPBOX_APP_SECRET or DROPBOX_REFRESH_TOKEN is not set in environment variables");
  }

  if (tokenInfo && tokenInfo.expiresAt > Date.now()) {
    return tokenInfo.accessToken;
  }

  try {
    const response = await fetch("https://api.dropboxapi.com/oauth2/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: REFRESH_TOKEN,
        client_id: APP_KEY,
        client_secret: APP_SECRET,
      } as Record<string, string>),
    });
    const responseText = await response.text();

    let data: TokenResponse;
    try {
      data = JSON.parse(responseText) as TokenResponse;
    } catch {
      throw new Error(`Dropbox token endpoint returned non-JSON (HTTP ${response.status}): ${responseText.slice(0, 200)}`);
    }

    if (!response.ok || !data.access_token) {
      // Surface Dropbox's own reason (e.g. invalid_grant, invalid_client).
      // Never log the token or secrets themselves.
      throw new Error(
        `Dropbox token refresh failed (HTTP ${response.status}): ${data.error ?? "unknown_error"}` +
          (data.error_description ? ` - ${data.error_description}` : "") +
          ` [app key length ${APP_KEY.length}, refresh token length ${REFRESH_TOKEN.length}]`
      );
    }

    tokenInfo = {
      accessToken: data.access_token,
      expiresAt: Date.now() + (data.expires_in || 3600) * 1000,
    };

    return tokenInfo.accessToken;
  } catch (error) {
    console.error("Error getting access token:", error);
    throw new Error("Failed to get access token");
  }
}

let dropboxInstance: Dropbox | null = null;
let currentAccessToken: string | null = null;

export async function getDropboxInstance(): Promise<Dropbox> {
  const accessToken = await getAccessToken();

  if (!dropboxInstance || currentAccessToken !== accessToken) {
    dropboxInstance = new Dropbox({
      accessToken,
      fetch: (url: RequestInfo, init?: RequestInit) => fetch(url, init) as Promise<Response>,
    });
    currentAccessToken = accessToken;
  }

  return dropboxInstance;
}

export async function uploadToDropbox(file: File, filePath: string): Promise<string> {
  try {
    const dropbox = await getDropboxInstance();
    const fileContent = await file.arrayBuffer();
    const response = await dropbox.filesUpload({
      path: filePath,
      contents: fileContent,
    });

    if (!response.result.path_display) {
      throw new Error("Failed to retrieve uploaded file path");
    }
    const sharedLinkResponse = await dropbox.sharingCreateSharedLinkWithSettings({
      path: response.result.path_display,
      settings: {
        requested_visibility: { ".tag": "public" },
      },
    });
    if (!sharedLinkResponse.result.url) {
      throw new Error("Failed to create shared link");
    }

    // Convert the shared link to a direct download link
    const directLink = sharedLinkResponse.result.url.replace("www.dropbox.com", "dl.dropboxusercontent.com");

    return directLink;
  } catch (error) {
    console.error("Error uploading file to Dropbox:", error);
    throw error;
  }
}

export async function deleteDropboxFile(path: string) {
  try {
    const dropbox = await getDropboxInstance();
    await dropbox.filesDeleteV2({ path });
  } catch (error: unknown) {
    const status =
      typeof error === "object" &&
        error !== null &&
        "status" in error &&
        typeof (error as { status?: unknown }).status === "number"
        ? (error as { status: number }).status
        : undefined;

    if (status !== 409) {
      throw error;
    }
  }
}
