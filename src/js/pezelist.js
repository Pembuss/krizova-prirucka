// Export nákupného zoznamu vo formáte „peze-list“ (v1):
// { "format": "peze-list", "v": 1, "name": "Názov", "items": [ { "n": "Mlieko", "q": 2, "u": "l", "note": "", "cat": "mliecne", "done": false } ] }
// u: ks | g | kg | ml | l | bal · cat je voliteľné (pri prázdnej hodnote sa vynecháva).
// Modul nemá závislosti, takže ho možno testovať aj v Node.

export const PEZE_UNITS = ['ks', 'g', 'kg', 'ml', 'l', 'bal'];

// items: [{ n, q, u, note?, cat?, done? }] → objekt formátu peze-list (neplatné riadky sa vynechajú)
export function buildPezeList(name, items) {
  const out = [];
  for (const it of items || []) {
    const n = String(it.n ?? '').trim();
    const q = Number(it.q);
    if (!n || !Number.isFinite(q) || q <= 0) continue;
    const row = { n, q: Math.round(q * 1000) / 1000, u: PEZE_UNITS.includes(it.u) ? it.u : 'ks', note: String(it.note ?? '').trim() };
    if (it.cat) row.cat = String(it.cat);
    row.done = !!it.done;
    out.push(row);
  }
  return { format: 'peze-list', v: 1, name: String(name ?? '').trim() || 'Zoznam', items: out };
}

export const pezeJson = (list) => JSON.stringify(list, null, 2) + '\n';

// Text na vloženie do poznámok: „- [ ] 2 kg jablká“ (hotové „- [x]“, poznámka v zátvorke)
export function pezeText(list) {
  return list.items.map((i) => `- [${i.done ? 'x' : ' '}] ${i.q} ${i.u} ${i.n}${i.note ? ` (${i.note})` : ''}`).join('\n');
}

// Názov súboru bez diakritiky a medzier
export const pezeFileName = (name) => `peze-list-${String(name).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'zoznam'}.json`;
