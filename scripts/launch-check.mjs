// A release build stops here until everything a stranger would read has been approved.
import fs from 'node:fs';
import path from 'node:path';
const root = path.join(import.meta.dirname, '..'), site = JSON.parse(fs.readFileSync(path.join(root, 'src/site.json'), 'utf8')), stop = [];
for (const [l, ok] of Object.entries(site.approved)) if (!ok) stop.push(`${l}: text not approved (src/site.json)`);
if (!site.email) stop.push('email: no public address (src/site.json)');
const dir = path.join(root, 'src/content/entries'), live = fs.readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.md')).map((f) => fs.readFileSync(path.join(dir, f), 'utf8')).filter((s) => !/^draft: true$/m.test(s));
if (live.some((s) => /^rights: pending$/m.test(s))) stop.push('an entry that is not a draft still waits for permission (rights: pending)');
if (live.some((s) => /SAMPLE/.test(s))) stop.push('an entry that is not a draft contains SAMPLE');
if (!live.some((s) => s.split('---').slice(2).join('').trim())) stop.push('entries: no published entry has any text yet');
if (stop.length) { console.error('Not ready to publish:\n- ' + stop.join('\n- ') + '\nUse "npm run review" for a local build with drafts.'); process.exit(1); }
