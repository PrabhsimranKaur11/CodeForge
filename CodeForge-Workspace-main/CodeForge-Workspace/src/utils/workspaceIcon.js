// src/utils/workspaceIcon.js
// A workspace icon is either a legacy emoji string ("🏢") or an uploaded
// photo URL (Cloudinary https:// URL, or a local "/uploads/..." path).
export const isImageIcon = (icon) => {
  if (typeof icon !== 'string') return false;
  return /^https?:\/\//i.test(icon) || icon.startsWith('/uploads/');
};