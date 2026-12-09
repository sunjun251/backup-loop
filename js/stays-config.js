/*
 * BACKUP LOOP: BOOKING.COM STAYS CONFIG  (single swap point)
 * ----------------------------------------------------------
 * Every "Search on Booking.com" button on the site is, today, a PLAIN Booking.com search link.
 * Backup Loop has NOT joined the Booking.com Affiliate Partner Programme yet, so nothing below is filled in
 * and NO affiliate ID is used.
 *
 * When the affiliate account is approved, edit ONLY this file:
 *   1. affiliateId: paste the real ID Booking.com gives you. It is appended to each plain search link
 *      as &aid=<id>. Confirm the exact link format in your Booking.com Partner Centre before relying on it.
 *   2. OR links: paste a full affiliate deep link for a town, keyed by its data-stay name
 *      (canmore, banff-town, lake-louise, jasper-town, hinton, golden, radium-hot-springs, revelstoke,
 *       tofino-ucluelet:tofino, tofino-ucluelet:ucluelet). A per-town link wins over affiliateId.
 * Any button that gets rewritten is marked rel="sponsored" and shows its "Ad" badge automatically.
 * Then review the stays disclosure text (it says the links are not affiliate links yet) and update it.
 */
window.BL_STAYS = {
  affiliateId: '',   // e.g. '1234567'  <- leave empty until Booking.com approves you
  links: {
    // 'canmore': 'https://www.booking.com/...your-affiliate-link...',
  }
};
