// Генерация каталога дел для бота: tgcloud/lib/cases-catalog.js из data.js и levels-extra.js.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'tgcloud/lib/cases-catalog.js');
const sandbox = { window: {} };
vm.createContext(sandbox);
for (const file of ['icons.js', 'rooms.js', 'rooms-extra.js', 'levels-extra.js', 'data.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), sandbox, { filename: file });
}

const levels = sandbox.window.LEVELS;
const parts = sandbox.window.PARTS || {};
if (!Array.isArray(levels) || levels.length !== 300) throw new Error(`Ожидалось 300 дел, получено ${levels && levels.length}`);
const catalog = levels.map((level, i) => {
  const id = i + 1;
  if (level.id !== id) throw new Error(`Нарушен порядок дел: ожидалось ${id}, получено ${level.id}`);
  const tagline = String(level.tagline || '');
  const theme = tagline.replace(new RegExp('^Дело\\s*№\\s*' + id + '\\s*·\\s*'), '').trim();
  const categories = (Array.isArray(level.categories) ? level.categories : []).map((c) => (typeof c === 'string' ? c : c && c.name)).filter(Boolean);
  return {
    id,
    title: String(level.title || ''),
    part: String(parts[level.part] || level.part || ''),
    theme,
    desc: String(level.desc || ''),
    categories,
  };
});

const text = `// Сгенерировано scripts/gen-cases-catalog.mjs — не редактировать вручную.\n// Каталог 300 дел для бота: название, часть, тема, описание и категории.\nexport const CASES_CATALOG = [\n${catalog.map((c) => '  ' + JSON.stringify(c) + ',').join('\n')}\n];\n`;
fs.writeFileSync(out, text);
console.log(`cases-catalog: ${catalog.length} дел, ${(Buffer.byteLength(text) / 1024).toFixed(1)} КБ`);
