/*
 * Awesome Meets: the ONE file to edit when a round opens or closes.
 *
 * TO OPEN A NEW ROUND
 *   1. Fill in `round` below (dates, texts, weeks).
 *   2. Set mode to 'open'.
 *   3. Put the same days into OPTIONS.days in networking-app/awesome-meets-backend.gs,
 *      then run  ./deploy.sh --deploy "open <month> round"  in networking-app/.
 *      (The script refuses days it does not know, so this step is not optional.)
 *   4. In the Google Sheet, rename the tab "Sign-ups" to "Sign-ups <last month>" so the new
 *      round starts from an empty tab and the counter starts from zero.
 *   5. Bump `version`, commit, push.
 *   The full checklist, including the emails that mention dates, is in README.md.
 *
 * The site closes itself at `closesAt` and turns back into the waitlist. Nothing to do on the day.
 * Afterwards, when you have a minute: set mode back to 'waitlist', move the round's name, month and
 * sign-up count into `lastRound`, and put the next month into round.label.
 *
 * TIMES are UTC. Helsinki is UTC+3 until the last Sunday of October and UTC+2 after it.
 *   4PM Helsinki in November = 14:00 UTC  ->  Date.UTC(2026, 10, 9, 14, 0, 0)
 *   (months count from 0: 9 = October, 10 = November)
 */
window.AM = {
  version: 'v3.42 · 19 Dec 2026',

  // Same Apps Script web app as the sign-up page on awesomemarketers.fi. Saves to the private Sheet.
  endpoint: 'https://script.google.com/macros/s/AKfycbxtaKFKri4vSEVKIYB3x26mPwqlUhfttJb2140a12CwglzSUaJkGkIJ9X_Kt9nRFGAW/exec',

  // 'waitlist' = collect emails for the next round. 'open' = show the sign-up form until closesAt.
  mode: 'open',   // December sign-ups opened 3 Nov 2026 (Anna: "open sign ups for december, say we close sign ups on november 23 and will match everyone by november 30", same form as November)

  // The round that already happened. Shown only while the waitlist is open.
  lastRound: {
    key: 'december',       // the live count is read from this round's tab ("Sign-ups December")
    label: 'December',
    name: 'Awesome Meets',
    month: 'December 2026',
    signups: 36,           // shown if the live count cannot be reached (30 from the form plus 6 carried over)
    countLabel: 'people signed up for December'
  },

  // The round that is running. It hands over to nextRound by itself at closesAt (site.js).
  // January (Anna, 26 Nov 2026: "close wed jan 6, match by mon jan 11"; 4PM is Claude's choice, like the earlier weekday closes).
  round: {
    key: 'january',        // the backend saves this round to the tab "Sign-ups January" (R4)
    label: 'January',      // "Sign up for January", "January cut-off in"
    name: 'Awesome Meets',
    opensAt: Date.UTC(2026, 10, 27, 8, 0, 0),    // the moment December's cut-off passed, for the progress bar
    closesAt: Date.UTC(2027, 0, 6, 14, 0, 0),    // Wed 6 Jan 2027 4PM Helsinki (UTC+2)
    closesLong: 'Wednesday 6 January at 4PM',
    closesShort: 'Wed 6 Jan, 4PM',
    matchedByLong: 'Monday 11 January',
    meetWindow: 'January',
    weeks: [],             // no days or times on the form, the group picks them (Anna, 3 Nov 2026: "November's form")
    extraActivities: ['Museum visit'],           // Anna: "the new form should have a new activity as an option - museum visit"
    notAlone: ['Museum visit']                   // Anna, 30 Nov 2026: "museum visit in january should never be picked up alone, there has to be another option chosen too"
  },

  // The round that takes over BY ITSELF the moment `round.closesAt` passes (Anna, 26 Nov 2026: "sign ups are open all the
  // time but the nearest matching date changes"). site.js swaps it in: the form stays open, the dates, the counter and the
  // form's extra options become this round's. The backend must know the same key FIRST (R5 in awesome-meets-backend.gs).
  // BEFORE THIS ROUND'S OWN CUT-OFF: move it into `round`, put the round that closed into `lastRound`, and write the round
  // after it here. With no nextRound the site falls back to the email waitlist when a round closes.
  // All dates for 2027 are approved (Anna, 19 Dec 2026): ~/brain/own/awesome-meets/projects/calendar-2027.md
  nextRound: {
    key: 'february',       // the backend saves this round to the tab "Sign-ups February" (R5)
    label: 'February',
    name: 'Awesome Meets',
    opensAt: Date.UTC(2027, 0, 6, 14, 0, 0),     // the moment January's cut-off passes
    closesAt: Date.UTC(2027, 0, 27, 14, 0, 0),   // Wed 27 Jan 2027 4PM Helsinki (UTC+2)
    closesLong: 'Wednesday 27 January at 4PM',
    closesShort: 'Wed 27 Jan, 4PM',
    matchedByLong: 'Monday 1 February',
    meetWindow: 'February',
    weeks: [],
    extraActivities: ['Museum visit'],
    notAlone: ['Museum visit']
  },

  // Recorded with every sign-up. Bump it whenever the data note on the form changes.
  // v5 (29 Sep 2026): same note as v4, heading now says "Awesome Meets" instead of "Awesome Autumn Meets".
  // v6 (6 Oct 2026): November form. Note rewritten: one person or two for a trio, what your match sees, no topics, emails only.
  // v10 (11 Dec 2026): "Where it's stored" now also names the member profile in the Awesome Meets database at Supabase (EU).
  //   The script's SB_CONSENT_OK (networking-app/awesome-meets-backend.gs) must name this same value: only sign-ups made
  //   under a note that says so are copied to the members' area.
  // v11 (11 Dec 2026): the line under the consent box now also says "By signing up you also agree to the terms" (the terms
  //   page went live that day) and links to the privacy policy. SB_CONSENT_OK in the script lists v10 and v11.
  // v12 (13 Dec 2026): "How you'll hear from me" names the new sender, anna@awesomemeets.com (Anna: "is it possible to switch my
  //   email address to anna@awesomemeets.com?"). SB_CONSENT_OK in the script lists v10, v11 and v12.
  consentVersion: '2026-12-13-v12',

  contactEmail: 'anna@awesomemarketers.fi'
};
