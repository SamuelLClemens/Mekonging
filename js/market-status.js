// What the Market says when the phone is online but the shared market does not answer (MK-A1).
//
// Until MK-A1 the Market screens said "No connection right now" in that case, which sent travellers
// to check a connection that worked. The phone's own state is a separate question: each screen asks
// online() first and keeps its "No connection" card for a phone that really is offline.
//
// MARKET_PAUSED is a fact about the backend, set by hand: the Supabase project has not answered since
// December 2026 (owner decision MK-1). It changes failure text only. No request is skipped, so the
// Market works by itself as soon as the backend answers. Set it to false in the release that follows
// the backend's return, or a short outage later would still read as a pause.
export const MARKET_PAUSED = true;

// `server` (a 5xx answer) counts only during the pause; otherwise it keeps its own "having trouble" text.
export function isOutage(err, paused = MARKET_PAUSED) {
  const code = err && err.code;
  return code === 'network' || (paused && code === 'server');
}

export const outageText = (paused = MARKET_PAUSED) => (paused
  ? 'The shared market is paused for now.'
  : 'Could not reach the shared market.');

// The second line of an outage card. The board is stored on the phone, so it needs no backend.
export const BOARD_STILL_WORKS = 'The board on this phone still works.';

// One line for a form or a button. `say` is the caller's own error text, `phoneOnline` is online().
export function failureText(err, say, phoneOnline = true) {
  if (!isOutage(err)) return say(err);
  return phoneOnline ? outageText() : say({ code: 'offline' });
}
