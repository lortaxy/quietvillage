const UPLOADS_BASE_URL = 'https://wadirumquietvillage.com/wp-content/uploads/';

/** Builds a full URL for an image in the original site's media library. */
export const uploadsUrl = (path) => `${UPLOADS_BASE_URL}${path}`;

/** The 700px-wide variant WordPress generates for each upload; used if the original fails to load. */
export const toThumbnailUrl = (url) => url.replace(/(\.\w+)$/, '-700x700$1');
