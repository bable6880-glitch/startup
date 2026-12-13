// Feature switches. Flip a value and redeploy — no other changes needed.

/**
 * WhatsApp contact links (kitchen page "Chat on WhatsApp" button and the
 * Elite dashboard support link). 
 * 
 * ⚠️ FEATURE DISABLED ⚠️
 * - Set to false to disable WhatsApp contact buttons on kitchen pages
 * - Set to true to enable WhatsApp "Chat" buttons and Elite support links
 * 
 * Cooks can still save a WhatsApp number in their profile; it is simply not shown to customers.
 * This works in conjunction with the WHATSAPP_FEATURE_ENABLED flag in whatsapp.service.ts
 * which controls actual WhatsApp API notifications.
 */
export const WHATSAPP_ENABLED = false;
