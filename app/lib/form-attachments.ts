import { getDropboxInstance } from "@/lib/utils/connectDropbox";

// Server-only. Gives a form upload a normal Dropbox share link, the same kind the
// CMS image uploads use, so an admin can open it directly.

function directLink(url: string) {
  return url.replace("www.dropbox.com", "dl.dropboxusercontent.com");
}

/** Creates a public share link for a Dropbox file, or reuses the one it already has. */
export async function getPublicDropboxLink(path: string): Promise<string> {
  const dropbox = await getDropboxInstance();
  try {
    const response = await dropbox.sharingCreateSharedLinkWithSettings({
      path,
      settings: { requested_visibility: { ".tag": "public" } },
    });
    return directLink(response.result.url);
  } catch (error) {
    // Dropbox refuses a second link for the same file; use the existing one.
    const existing = await dropbox.sharingListSharedLinks({ path, direct_only: true });
    const url = existing.result.links[0]?.url;
    if (!url) throw error;
    return directLink(url);
  }
}
