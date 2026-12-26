// The emergency numbers a first-aid card names inside its sentences (js/data/firstaid.js), keyed by topic id.
// The screen prints each one under the card with numberRow(), so its checked date and sources (or "Unverified")
// show beside the sentence. The sentences stay as written: they are translation keys in js/data/safety-text.<code>.js.
// A file of its own (MK-SOS-3): a new export added to a module an open tab already holds would fail to link.
// scripts/check-emergency-sources.py fails when a card names a number that has no row here, and every number here
// needs a record in js/data/emergency-sources.js. Never call a number to test it.
export const CARD_NUMBERS = {
  'calling-for-help-thailand': { cc: 'th', rows: [
    { label: 'Ambulance / medical', number: '1669' },
    { label: 'Police', number: '191' },
    { label: 'Fire', number: '199' },
    { label: 'Tourist Police (English)', number: '1155' },
    { label: 'Poison Center', number: '1367' },
    { label: 'Marine Department', number: '1199' },
  ] },
  'child-poisoning': { cc: 'th', rows: [
    { label: 'Poison Center', number: '1367' },
  ] },
};
