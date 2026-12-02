/**
 * UK Photography — Client Testimonials Data
 *
 * AUTHENTICITY POLICY:
 * - Only genuine, client-approved feedback may be placed in `PUBLISHED_TESTIMONIALS` with `approved: true`.
 * - Temporary placeholders live strictly in `PLACEHOLDER_TESTIMONIALS` (`approved: false`) and are
 *   always clearly labelled as unpublished placeholders.
 * - Never invent customer names, quotes, dates, star ratings, or customer photographs.
 */

export const TESTIMONIAL_CATEGORIES = [
  'Traditional South Indian Weddings',
  'Engagement',
  'Marriage',
  'Brahmopadesha',
  'Baby Shower / Seemantham',
  'Birthday and Family Celebrations',
  'Reception',
  'Housewarming',
];

/**
 * Approved customer testimonials (`approved: true` only).
 * Entry shape:
 * {
 *   id: string,
 *   customerName: string,
 *   eventCategory: string,
 *   reviewText: string,
 *   reviewDate?: string | null,
 *   approved: true,
 *   customerPhoto?: string | null,
 * }
 */
export const PUBLISHED_TESTIMONIALS = [];

/**
 * Clearly labelled temporary placeholders shown only while `PUBLISHED_TESTIMONIALS` is empty.
 */
export const PLACEHOLDER_TESTIMONIALS = [
  {
    id: 'placeholder-01',
    customerName: 'Awaiting Customer Approval',
    eventCategory: 'To Be Confirmed',
    reviewText: 'Genuine customer feedback will be added here after receiving approval.',
    reviewDate: null,
    approved: false,
    customerPhoto: null,
    placeholderLabel: 'Sample Placeholder – Not a Published Review',
  },
  {
    id: 'placeholder-02',
    customerName: 'Awaiting Customer Approval',
    eventCategory: 'To Be Confirmed',
    reviewText: 'Genuine customer feedback will be added here after receiving approval.',
    reviewDate: null,
    approved: false,
    customerPhoto: null,
    placeholderLabel: 'Sample Placeholder – Not a Published Review',
  },
  {
    id: 'placeholder-03',
    customerName: 'Awaiting Customer Approval',
    eventCategory: 'To Be Confirmed',
    reviewText: 'Genuine customer feedback will be added here after receiving approval.',
    reviewDate: null,
    approved: false,
    customerPhoto: null,
    placeholderLabel: 'Sample Placeholder – Not a Published Review',
  },
];

/**
 * Returns only verified, client-approved testimonials, optionally filtered by event category.
 * @param {string} [category]
 * @returns {Array}
 */
export function getApprovedTestimonials(category = 'All') {
  const approvedOnly = PUBLISHED_TESTIMONIALS.filter((item) => item.approved === true);
  if (!category || category === 'All') return approvedOnly;
  return approvedOnly.filter((item) => item.eventCategory === category);
}
