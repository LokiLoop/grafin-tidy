/* Генератор вопросов по книге для закрытия дел.
   Запуск: node scripts/gen-book-quiz.mjs
   Читает book.js и пишет book-quiz.js: 300 уникальных вопросов и наборов ответов. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sandbox = { window: {} };
sandbox.window.window = sandbox.window;
vm.runInNewContext(fs.readFileSync(path.join(root, 'book.js'), 'utf8'), sandbox);
const stories = sandbox.window.BOOK_RETELLINGS;
if (!Array.isArray(stories) || stories.length !== 300) throw new Error('В book.js должно быть 300 рассказов');

function summary(story, max = 118) {
  let s = String(story.text || '').trim().split(/(?<=[.!?])\s+/)[0].trim();
  if (s.length > max) {
    s = s.slice(0, max - 1);
    s = s.slice(0, s.lastIndexOf(' ')).replace(/[,;:—–-]$/, '') + '…';
  }
  return s;
}

const summaries = stories.map((s) => summary(s));
if (new Set(summaries).size !== stories.length) throw new Error('Краткие ответы должны быть уникальны');
if (new Set(stories.map((s) => s.title)).size !== stories.length) throw new Error('Названия рассказов должны быть уникальны');

const QUESTION_TPL = [
  (s) => `Что происходит в рассказе «${s.title}»?`,
  (s) => `О чём говорится в рассказе «${s.title}»?`,
  (s) => `Какое событие описано в рассказе «${s.title}»?`,
  (s) => `Какой эпизод относится к рассказу «${s.title}»?`,
];

function seededShuffle(arr, seed) {
  const out = arr.slice();
  let a = (seed >>> 0) || 1;
  const rnd = () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const raw = stories.map((story, i) => {
  const n = i + 1;
  const distractors = [(i + 53) % 300, (i + 127) % 300, (i + 211) % 300];
  const picks = seededShuffle([i, ...distractors], n * 2654435761 + 17);
  return [n, QUESTION_TPL[i % QUESTION_TPL.length](story), picks.map((j) => j + 1)];
});

const seenQuestions = new Set(raw.map((q) => q[1]));
const seenSets = new Set(raw.map((q) => q[2].slice().sort((a, b) => a - b).join(',')));
if (seenQuestions.size !== 300) throw new Error('Вопросы повторяются');
if (seenSets.size !== 300) throw new Error('Наборы ответов повторяются');
for (const q of raw) {
  if (q[2].length !== 4 || new Set(q[2]).size !== 4 || !q[2].includes(q[0])) throw new Error(`Некорректный вопрос № ${q[0]}`);
}

const out = `/* Граф Аверин · Уютные дела — 300 уникальных вопросов по книге для закрытия дел.
   Сгенерировано из book.js скриптом scripts/gen-book-quiz.mjs.
   Формат raw: [номер рассказа, вопрос, [4 номера рассказов-вариантов]]. */
(function () {
  'use strict';
  const STORIES = window.BOOK_RETELLINGS || [];
  const RAW = ${JSON.stringify(raw)};
  function summary(story) {
    let s = String(story && story.text || '').trim().split(/(?<=[.!?])\\s+/)[0].trim();
    if (s.length > 118) {
      s = s.slice(0, 117);
      s = s.slice(0, s.lastIndexOf(' ')).replace(/[,;:—–-]$/, '') + '…';
    }
    return s;
  }
  window.BOOK_QUIZ = RAW.map(([n, question, picks]) => {
    const story = STORIES[n - 1] || { title: '', text: '' };
    const options = picks.map((k) => {
      const other = STORIES[k - 1] || { title: '', text: '' };
      return { t: summary(other), why: k === n ? '' : \`Это эпизод из рассказа № \${k} «\${other.title}».\` };
    });
    return {
      n,
      question,
      title: story.title,
      part: story.part,
      options,
      answer: picks.indexOf(n),
      explain: \`Рассказ № \${n} «\${story.title}»: \${summary(story)}\`,
    };
  });
})();
`;
fs.writeFileSync(path.join(root, 'book-quiz.js'), out);
console.log(`book-quiz.js: ${raw.length} вопросов, ${seenSets.size} уникальных наборов ответов`);
