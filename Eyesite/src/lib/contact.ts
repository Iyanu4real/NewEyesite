/**
 * One place to edit: the business's real WhatsApp number and social handles.
 * Every floating button on the homepage builds its link from these values.
 */

// Digits only, country code first, no "+" and no spaces.
const WHATSAPP_NUMBER = "2347074156446";

// Pre-fills the first message so the chat opens with context.
const WHATSAPP_MESSAGE =
  "Hi Eyesite Ventures!!! I'd like to ask about your frames.";

// Instagram username, without the "@".
const INSTAGRAM_HANDLE = "realeyesite";

// X (Twitter) username, without the "@".
const X_HANDLE = "RealEyesite";

// X only opens a DM compose when it is given the account's numeric id.
// Leave empty to fall back to opening the profile.
const X_RECIPIENT_ID = "2117153627915632641";

export const contactLinks = {
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  instagram: `https://ig.me/m/${INSTAGRAM_HANDLE}`,
  x: X_RECIPIENT_ID
    ? `https://twitter.com/messages/compose?recipient_id=${X_RECIPIENT_ID}`
    : `https://x.com/${X_HANDLE}`,
} as const;
