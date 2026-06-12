/**
 * Validation utility functions for QR code content types.
 */

/**
 * Validates a URL string.
 * @param {string} url - URL to validate
 * @returns {boolean}
 */
export function isValidUrl(url) {
  try {
    const parsed = new URL(url);
    return ['http:', 'https:'].includes(parsed.protocol);
  } catch {
    return false;
  }
}

/**
 * Validates an email address.
 * @param {string} email - Email to validate
 * @returns {boolean}
 */
export function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

/**
 * Validates a phone number (international format accepted).
 * @param {string} phone - Phone number to validate
 * @returns {boolean}
 */
export function isValidPhone(phone) {
  const re = /^\+?[\d\s\-().]{7,20}$/;
  return re.test(phone);
}

/**
 * Validates content based on its type.
 * @param {string} content - The content to validate
 * @param {string} type - One of: url, text, phone, email
 * @returns {{ valid: boolean, message: string }}
 */
export function validateContent(content, type) {
  if (!content || !content.trim()) {
    return { valid: false, message: 'Please enter some content to generate a QR code.' };
  }

  const trimmed = content.trim();

  switch (type) {
    case 'url':
      if (!isValidUrl(trimmed)) {
        return { valid: false, message: 'Please enter a valid URL (e.g., https://example.com).' };
      }
      break;
    case 'email':
      if (!isValidEmail(trimmed)) {
        return { valid: false, message: 'Please enter a valid email address.' };
      }
      break;
    case 'phone':
      if (!isValidPhone(trimmed)) {
        return { valid: false, message: 'Please enter a valid phone number.' };
      }
      break;
    case 'text':
      if (trimmed.length > 2000) {
        return { valid: false, message: 'Text must be under 2000 characters.' };
      }
      break;
    default:
      break;
  }

  return { valid: true, message: '' };
}
