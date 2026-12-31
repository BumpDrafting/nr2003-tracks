// Where the .zip files live. If they ever move, put the new address here, ending in a slash.
// Opened from this PC, the page uses the local "downloads" folder instead.
const DOWNLOADS = ["localhost","127.0.0.1",""].includes(location.hostname) ? "downloads/" : "https://github.com/BumpDrafting/nr2003-tracks/releases/download/v1/";

// GitHub counts every download of a file. Replacing a file starts its count again at 0.
const COUNTS = "https://api.github.com/repos/BumpDrafting/nr2003-tracks/releases/tags/v1";
// Files uploaded before this moment were each fetched twice as a check; those two are not counted.
const CHECKED_BEFORE = "2026-12-31T20:10:00Z", CHECKS = 2;
