// One way to show a form error so a screen reader hears which field it belongs to (MK-D6).
// The error line is a role="alert" element. showError() fills it, and marks the field that
// caused it with aria-invalid="true" and aria-describedby pointing at the line. clearError()
// undoes both. A new file, not util.js: a screen loaded lazily after a deploy must not import a new
// name from a module an open tab already holds (CLAUDE.md, lazy data modules).
let seq = 0;
const marked = new WeakMap();

function unmark(err) {
  const f = marked.get(err);
  if (!f) return;
  f.removeAttribute('aria-invalid');
  const rest = (f.getAttribute('aria-describedby') || '').split(/\s+/).filter((t) => t && t !== err.id);
  if (rest.length) f.setAttribute('aria-describedby', rest.join(' ')); else f.removeAttribute('aria-describedby');
  marked.delete(err);
}

export function clearError(err) {
  if (!err) return;
  unmark(err);
  err.textContent = '';
}

export function showError(err, text, field) {
  if (!err) return;
  if (!err.id) err.id = `field-err-${++seq}`;
  unmark(err);
  err.textContent = text || '';
  if (text && field) {
    field.setAttribute('aria-invalid', 'true');
    const cur = (field.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
    if (!cur.includes(err.id)) cur.push(err.id);
    field.setAttribute('aria-describedby', cur.join(' '));
    marked.set(err, field);
  }
}
