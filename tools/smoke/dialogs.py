"""Dialog pass (MK-13): click through the flows whose native alert() or prompt() F-32 (PR 208) replaced.

F-32 removed 38 call sites (36 alert, 2 prompt; `git show 4464667`). The audit row says 39. Every site is named in
SITES below with its file and what it says, and every flow in FLOWS lists the sites it reaches, so the log prints
"N of 38 sites reached" and the names of the rest. A site that only runs after an internal error (a catch block that
shows e.message) cannot be clicked to, and is listed as NOT REACHED with the reason; nothing is stubbed.

A flow passes when each expected in-app dialog (.confirm-card, role dialog or alertdialog) opens with the expected
words, closes when dismissed, no native alert, confirm or prompt is called (the page's window.alert, confirm and
prompt are replaced with recorders), and the flow logged no console.error and threw nothing.
"""
import json

# (site id, file, what the traveller sees, reason when it cannot be reached by a click)
SITES = [
    ('off-name', 'offline-areas-ui.js', 'prompt: Name this offline area', 'needs a drawn map area; the map never paints headless'),
    ('cal-preg-date', 'calendar.js', 'Pick a date. (pregnancy)', ''),
    ('cal-pin-set', 'calendar.js', 'PIN set.', ''),
    ('cal-pin-bad', 'calendar.js', 'Use 4-8 digits.', ''),
    ('cal-no-date', 'calendar.js', 'Pick a date. (entry)', ''),
    ('cal-no-title', 'calendar.js', 'Add a title.', ''),
    ('exp-save-empty', 'export.js', 'Nothing to export yet.', 'every builder returns content for empty data (measured: 10 save and share buttons open no dialog)'),
    ('exp-save-err', 'export.js', 'Could not build that file (save)', 'error path of build()'),
    ('exp-share-empty', 'export.js', 'Nothing to share yet.', 'every builder returns content for empty data'),
    ('exp-share-err', 'export.js', 'Could not build that file (share)', 'error path of build()'),
    ('jr-caption', 'journal.js', 'prompt: Photo caption', 'needs a stored photo blob'),
    ('jr-empty', 'journal.js', 'Write something, or record a voice note, first.', ''),
    ('pl-share-empty', 'places.js', 'Add a star rating, a review or a photo first.', ''),
    ('pl-share-err', 'places.js', 'Could not build the review to share.', 'error path of the page builder'),
    ('st-notify', 'settings.js', 'Device notifications are on / off.', ''),
    ('st-backup-err', 'settings.js', 'Could not create the backup file.', 'error path of the backup builder'),
    ('st-restore-ok', 'settings.js', 'Restored N journal ... entries.', ''),
    ('st-restore-bad', 'settings.js', 'Could not restore that file.', ''),
    ('tr-name', 'transport.js', 'Give the place a name.', ''),
    ('vt-nofile', 'vault.js', 'Choose a file first.', ''),
    ('vt-add-err', 'vault.js', 'vaultAdd failed (e.message)', 'error path of vaultAdd'),
    ('vt-nonote', 'vault.js', 'Enter something to save.', ''),
    ('vt-note-err', 'vault.js', 'vaultAddNote failed (e.message)', 'error path of vaultAddNote'),
    ('vt-reveal-err', 'vault.js', 'vaultGetNote failed (e.message)', 'error path of vaultGetNote'),
    ('vt-view-err', 'vault.js', 'vaultGet failed (e.message)', 'error path of vaultGet'),
    ('vt-rec-err', 'vault.js', 'vaultCreateRecovery failed (e.message)', 'error path of vaultCreateRecovery'),
    ('vt-rec-rm-err', 'vault.js', 'vaultRemoveRecovery failed (e.message)', 'error path of vaultRemoveRecovery'),
    ('vt-newpass-empty', 'vault.js', 'Enter a new passcode.', ''),
    ('vt-newpass-mismatch', 'vault.js', 'The new passcodes do not match.', ''),
    ('vt-newpass-ok', 'vault.js', 'Passcode changed.', ''),
    ('vt-newpass-err', 'vault.js', 'vaultChangePasscode failed (e.message)', 'error path of vaultChangePasscode'),
    ('vt-hint-ok', 'vault.js', 'Reminder saved.', ''),
    ('vt-download-err', 'vault.js', 'vaultDownload failed (e.message)', 'error path of vaultDownload'),
    ('vt-share-unsupported', 'vault.js', 'Sharing files is not supported on this device.', 'Chrome has navigator.canShare, so this branch needs a browser without it'),
    ('vt-share-err', 'vault.js', 'share failed (e.message)', 'error path of navigator.share'),
    ('vt-restore-ok', 'vault.js', 'Restored N items.', 'needs a valid vault backup file, which only an unlocked vault with a document can make'),
    ('vt-restore-err', 'vault.js', 'importVault failed (e.message)', ''),
    ('vt-setup-mismatch', 'vault.js', 'The passcodes do not match.', ''),
    ('vt-setup-err', 'vault.js', 'vaultSetup failed (e.message)', ''),
]

HELPERS = """(() => {
  if (window.__smk) return true;
  window.__native = []; window.__added = [];
  new MutationObserver((ms) => { for (const m of ms) m.addedNodes.forEach((n) => { if (n.nodeType === 1) { const d = n.matches('.confirm-card') ? n : n.querySelector('.confirm-card'); if (d) window.__added.push((d.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 200)); } }); }).observe(document, { childList: true, subtree: true });
  for (const k of ['alert', 'confirm', 'prompt']) window[k] = (...a) => { window.__native.push(k + ': ' + String(a[0]).slice(0, 60)); return k === 'confirm' ? false : (k === 'prompt' ? null : undefined); };
  const norm = (s) => String(s || '').replace(/\\s+/g, ' ').trim();
  const shown = (e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
  const nameOf = (e, deep) => norm(e.getAttribute('aria-label') || e.placeholder || (/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName) ? '' : e.textContent) || e.title
    || (deep ? (e.closest('label') ? e.closest('label').textContent : (e.parentElement ? e.parentElement.textContent : '').slice(0, 40)) : ''));
  const root = () => { const d = document.querySelectorAll('.confirm-card'); return d.length ? d[d.length - 1].closest('.sheet-backdrop') || d[d.length - 1] : document; };
  const opens = (e) => { for (let p = e.parentElement; p; p = p.parentElement) if (p.tagName === 'DETAILS') p.open = true; };
  const pick = (re, sel, scope) => {
    const r = new RegExp(re, 'i');
    const all = [...(scope || document).querySelectorAll(sel)].filter((e) => shown(e) || e.closest('details'));
    return all.find((e) => r.test(nameOf(e, false))) || all.find((e) => !/^(checkbox|radio)$/.test(e.type) && r.test(nameOf(e, true)));
  };
  const BTN = 'button,a,summary,[role=button],.chip,.btn';
  const FIELD = 'input,textarea,select';
  window.__smk = {
    click: (re) => { const e = pick(re, BTN, document.querySelector('.confirm-card') ? null : document); if (!e) return false; opens(e); e.scrollIntoView({ block: 'center' }); e.click(); return true; },
    fill: (re, v) => {
      const e = pick(re, FIELD, document);
      if (!e) return false;
      opens(e);
      const proto = e.tagName === 'SELECT' ? HTMLSelectElement : (e.tagName === 'TEXTAREA' ? HTMLTextAreaElement : HTMLInputElement);
      const set = Object.getOwnPropertyDescriptor(proto.prototype, 'value').set;
      set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    },
    file: (sel, name, mime, text) => {
      const e = document.querySelector(sel);
      if (!e) return false;
      const dt = new DataTransfer(); dt.items.add(new File([text], name, { type: mime }));
      e.files = dt.files; e.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    },
    dialog: () => {
      const d = document.querySelector('.confirm-card');
      if (!d || !shown(d)) return null;
      return { role: d.getAttribute('role'), text: norm(d.textContent), buttons: [...d.querySelectorAll('button')].map(nameOf) };
    },
    press: (label) => {
      const d = document.querySelector('.confirm-card');
      const b = d && [...d.querySelectorAll('button')].find((x) => new RegExp(label, 'i').test(nameOf(x)));
      if (!b) return false;
      b.click(); return true;
    },
    text: () => norm((document.getElementById('app') || document.body).textContent).slice(0, 1500),
    controls: () => [...document.querySelectorAll('#app button,#app a,#app summary,#app input,#app textarea,#app select')].filter(shown).map((e) => e.tagName.toLowerCase() + ':' + nameOf(e).slice(0, 40)),
    native: () => window.__native.slice(),
    added: () => window.__added.slice(),
  };
  return true;
})()"""

VAULT_PW = 'smoke-pass-1'


def _seed_state(js_body):
    return "(async()=>{const s=await import('/js/state.js');" + js_body + ";s.flushSaveNow();return true})()"


# A step is one of:
#   ('click', regex)            press a visible control whose name matches
#   ('fill', regex, value)      set a field found by placeholder, aria-label or text
#   ('file', css, name, mime, text)
#   ('expect', site, regex, dismiss)   an in-app dialog must be open and say regex; then press the dismiss button
#   ('wait', seconds)
FLOWS = [
    {'id': 'transport-noname', 'route': '#addpin', 'steps': [
        ('click', r'^save place$'), ('expect', 'tr-name', r'give the place a name', 'ok')]},
    {'id': 'journal-empty', 'route': '#journal-add', 'steps': [
        ('click', r'^save to journal$'), ('expect', 'jr-empty', r'write something', 'ok')]},
    {'id': 'calendar-no-date', 'route': '#calendar-add', 'steps': [
        ('click', r'^save$'), ('expect', 'cal-no-date', r'pick a date', 'ok'),
        ('fill', r'^date$', '2026-12-20'), ('click', r'^save$'), ('expect', 'cal-no-title', r'add a title', 'ok')]},
    {'id': 'settings-notify', 'known': 'notice then render(): main.js render() closes every modal', 'route': '#settings', 'steps': [
        ('grant', 'notifications'), ('click', r'allow device notifications'), ('wait', 0.6), ('expect', 'st-notify', r'notifications', 'ok')]},
    {'id': 'settings-restore-bad', 'route': '#settings', 'steps': [
        ('file', 'input[aria-label^="Choose a backup file"]', 'backup.json', 'application/json', 'not a backup'),
        ('expect', None, r'restore this backup', 'restore'), ('wait', 0.6),
        ('expect', 'st-restore-bad', r'could not restore|not a|invalid', 'ok')]},
    {'id': 'vault-setup', 'route': '#vault', 'steps': [
        ('fill', r'choose a passcode', 'ab'), ('fill', r'^confirm passcode', 'ab'), ('click', r'create vault'),
        ('expect', 'vt-setup-err', r'.', 'ok'),
        ('fill', r'choose a passcode', 'abcd'), ('fill', r'^confirm passcode', 'wxyz'), ('click', r'create vault'),
        ('expect', 'vt-setup-mismatch', r'passcodes do not match', 'ok'),
        ('fill', r'choose a passcode', VAULT_PW), ('fill', r'^confirm passcode', VAULT_PW), ('click', r'create vault'), ('wait', 1.5),
        ('click', r'saved it|i have|continue|done|ok')]},
    {'id': 'vault-restore-bad', 'route': '#vault', 'steps': [
        ('fill', r'^passcode$', 'abcd'), ('click', r'^unlock'), ('wait', 1.5),
        ('file', 'input[type=file][accept^="application/json"]', 'vault.json', 'application/json', 'not a vault'),
        ('expect', None, r'restore this vault backup', 'restore'), ('wait', 0.8),
        ('expect', 'vt-restore-err', r'.', 'ok')]},
    {'id': 'vault-unlocked', 'route': '#vault', 'steps': [
        ('fill', r'^passcode$', VAULT_PW), ('click', r'^unlock'), ('wait', 1.5),
        ('click', r'encrypt & save'), ('expect', 'vt-nofile', r'choose a file first', 'ok'),
        ('click', r'encrypt & save'), ('expect', 'vt-nonote', r'enter something|choose a file', 'ok'),
        ('click', r'^change passcode$'), ('expect', 'vt-newpass-empty', r'enter a new passcode', 'ok'),
        ('fill', r'^new passcode \(min 4\)', 'abcd'), ('fill', r'^confirm new passcode', 'wxyz'),
        ('click', r'^change passcode$'), ('expect', 'vt-newpass-mismatch', r'do not match', 'ok'),
        ('fill', r'^confirm new passcode', 'abcd'), ('click', r'^change passcode$'),
        ('expect', 'vt-newpass-ok', r'passcode changed', 'ok'),
        ('click', r'save reminder only'), ('expect', 'vt-hint-ok', r'reminder saved', 'ok'),
        ('click', r'share the encrypted|share'), ('wait', 0.6),
        ('expect', 'vt-share-err', r'user gesture|not supported|share', 'ok')]},
    {'id': 'calendar-private', 'route': '#calendar', 'steps': [
        ('click', r'turn on private calendar'),
        ('click', r'^start tracking'), ('expect', 'cal-preg-date', r'pick a date', 'ok'),
        ('fill', r'4.8 digit pin', '12'), ('click', r'^set pin$'), ('expect', 'cal-pin-bad', r'4.8 digits', 'ok'),
        ]},
    {'id': 'calendar-pin-set', 'known': 'notice then render(): main.js render() closes every modal', 'route': '#calendar', 'steps': [
        ('try', r'turn on private calendar'),
        ('fill', r'4.8 digit pin', '1234'), ('click', r'^set pin$'), ('expect', 'cal-pin-set', r'pin set', 'ok')]},
    {'id': 'settings-restore-ok', 'known': 'notice then go(): main.js render() closes every modal', 'route': '#settings', 'steps': [
        ('backup', 'input[aria-label^="Choose a backup file"]'),
        ('expect', None, r'restore this backup', 'restore'), ('wait', 0.6),
        ('expect', 'st-restore-ok', r'restored', 'ok')]},
    {'id': 'place-review-empty', 'route': '#place-th-bkk-wat-pho', 'steps': [
        ('click', r'share my review'), ('expect', 'pl-share-empty', r'add a star rating', 'ok')]},
]


def poll(c, expr, seconds=4.0):
    """Evaluate expr until it is truthy (returns it) or the time is up (returns None)."""
    import time
    end = time.time() + seconds
    while True:
        v = c.js(expr)
        if v:
            return v
        if time.time() > end:
            return None
        c.pump(0.12)


def run_steps(c, steps, collect, reached):
    """Run one flow's steps on the loaded page; return a list of problems and add reached site ids to `reached`."""
    import re
    problems = []
    for st in steps:
        op = st[0]
        if op == 'click':
            if not poll(c, 'window.__smk.click(%s)' % json.dumps(st[1])):
                return problems + ['no control matches /%s/; page has: %s' % (st[1], ', '.join((c.js('window.__smk.controls()') or [])[:14]))]
            c.pump(0.15)
        elif op == 'try':
            poll(c, 'window.__smk.click(%s)' % json.dumps(st[1]), 1.5)
        elif op == 'fill':
            if not poll(c, 'window.__smk.fill(%s, %s)' % (json.dumps(st[1]), json.dumps(st[2]))):
                return problems + ['no field matches /%s/' % st[1]]
        elif op == 'file':
            if not poll(c, 'window.__smk.file(%s, %s, %s, %s)' % tuple(json.dumps(x) for x in st[1:5])):
                return problems + ['no file input ' + st[1]]
        elif op == 'grant':
            c.send('Browser.grantPermissions', {'permissions': [st[1]], 'origin': c.js('location.origin')})
        elif op == 'backup':
            txt = c.js("(async()=>{const s=await import('/js/state.js');return s.exportData()})()")
            if not poll(c, 'window.__smk.file(%s, "backup.json", "application/json", %s)' % (json.dumps(st[1]), json.dumps(txt if isinstance(txt, str) else json.dumps(txt)))):
                return problems + ['no file input ' + st[1]]
        elif op == 'wait':
            c.pump(st[1])
        elif op == 'expect':
            d = poll(c, 'window.__smk.dialog()', 2.5)
            if not d:
                flashed = [t for t in (c.js('window.__smk.added()') or []) if re.search(st[2], t, re.I)]
                if flashed:
                    if st[1]:
                        reached.add(st[1])
                    return problems + ['opened and was closed at once by a re-render: "%s"' % flashed[0][:60]]
                return problems + ['no in-app dialog opened%s (expected /%s/)' % (' for ' + st[1] if st[1] else '', st[2])]
            if d['role'] not in ('dialog', 'alertdialog'):
                problems.append('dialog has role %r' % d['role'])
            if not re.search(st[2], d['text'], re.I):
                return problems + ['dialog says %r, expected /%s/' % (d['text'][:80], st[2])]
            if not c.js('window.__smk.press(%s)' % json.dumps(st[3])):
                return problems + ['dialog has no %r button (%s)' % (st[3], ', '.join(d['buttons']))]
            if st[3] != 'restore' and not poll(c, '!window.__smk.dialog()', 3):
                problems.append('dialog did not close after %r' % st[3])
            if st[1]:
                reached.add(st[1])
    nat = c.js('window.__smk.native()')
    if nat:
        problems.append('native dialog called: ' + '; '.join(nat))
    return problems + collect(c)


def run_flows(c, base, load, collect, only=None):
    """Run FLOWS on a connected Chrome. Returns (results, reached): results is a list of (id, problems)."""
    c.send('Page.addScriptToEvaluateOnNewDocument', {'source': HELPERS})
    results, reached = [], set()
    for i, f in enumerate(FLOWS):
        if only and f['id'] not in only:
            continue
        problems = []
        try:
            if f.get('seed'):
                load(c, '%s/?dseed=%d#settings' % (base, i))
                c.js(f['seed'])
            st = load(c, '%s/?dlg=%d%s' % (base, i, f['route']))
            if not st.get('ok'):
                st = load(c, '%s/?dlg=%dr%s' % (base, i, f['route']))      # one retry: a cold lazy module can miss the 20 s wait
            c.js(HELPERS)
            if not st.get('ok'):
                problems.append('screen did not mount')
            else:
                problems += run_steps(c, f['steps'], collect, reached)
        except (TimeoutError, RuntimeError) as e:
            problems.append('driver: ' + str(e)[:160])
        if f.get('known') and problems:
            problems = ['KNOWN DEFECT (%s): %s' % (f['known'], problems[0])]
        results.append((f['id'], problems))
    return results, reached


PLANT_CLEAN = ("data:text/html,<div id=app><button id=b onclick=\"var d=document.createElement('div');d.className='confirm-card';"
               "d.setAttribute('role','alertdialog');d.innerHTML='<p>All good</p><button>OK</button>';"
               "d.querySelector('button').onclick=function(){d.remove()};document.body.append(d)\">go</button></div>")
PLANT_NATIVE = "data:text/html,<div id=app><button onclick=\"alert('native')\">go</button></div>"
PLANT_SILENT = "data:text/html,<div id=app><button>go</button></div>"
PLANT_ERROR = ("data:text/html,<div id=app><button onclick=\"console.error('planted');var d=document.createElement('div');d.className='confirm-card';"
               "d.setAttribute('role','alertdialog');d.innerHTML='<p>All good</p><button>OK</button>';"
               "d.querySelector('button').onclick=function(){d.remove()};document.body.append(d)\">go</button></div>")
PLANT_STEPS = [('click', r'^go$'), ('expect', None, r'all good', 'ok')]


def control(c, collect):
    """None when planted dialog defects are reported and a clean flow is not; else a message."""
    c.send('Page.addScriptToEvaluateOnNewDocument', {'source': HELPERS})
    cases = [('clean', PLANT_CLEAN, False), ('native alert', PLANT_NATIVE, True), ('no dialog', PLANT_SILENT, True),
             ('console.error', PLANT_ERROR, True)]
    for name, url, should_fail in cases:
        c.send('Page.navigate', {'url': url})
        c.pump(0.4)
        c.js(HELPERS)
        c.events.clear()
        got = run_steps(c, PLANT_STEPS, collect, set())
        if bool(got) != should_fail:
            return 'dialog control "%s": expected %s, got %s' % (name, 'a report' if should_fail else 'none', got)
    return None
