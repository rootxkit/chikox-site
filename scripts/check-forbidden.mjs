// Fails the build if the built site contains text that must never be
// published: system hostnames, addresses, country or agency names,
// references to environments and configuration files, or wording about
// the project's own process (plans, testing, status) instead of the product.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.argv[2] ?? 'dist';

/** Matched as plain substrings, case-sensitively, in every text file. */
const FORBIDDEN = [
  'uspace-authority.',
  'uspace-ansp.',
  'uspace-cisp.',
  'uspace-ussp.',
  '209.38',
  'Georgia',
  'საქართველო',
  'თბილის',
  'Tbilisi',
  'GCAA',
  'staging',
  '.env',
  'Sakaeronavigatsia',
  'uas.gov.ge',
  'DigitalOcean',
  'github',
  'GitHub',
  'rootxkit',
  'uspace-lab',
  'handbook',
];

/**
 * Process wording: the site describes what the product does, in the present
 * tense. Matched as whole words, case-insensitively, in the visible text
 * and attributes of HTML pages only.
 */
const PROCESS_WORDS = [
  'roadmap',
  'milestone',
  'work package',
  'workpackage',
  'backlog',
  'coming soon',
  'in progress',
  'work in progress',
  'under development',
  'in development',
  'not yet',
  'to do',
  'todo',
  'tbd',
  'planned for',
  'we plan',
  'will be added',
  'will support',
  'upcoming',
  'pilot project',
  'pilot phase',
  'proof of concept',
  'prototype',
  'beta',
  'alpha version',
  'soft launch',
  'being tested',
  'under test',
  'test lab',
  'simulated',
  'simulation',
  'reference implementation',
  'no certification is claimed',
  'designed for national-scale',
  // Georgian
  'გზამკვლევი რუკა',
  'სამუშაო პაკეტ',
  'მალე დაემატება',
  'მუშავდება',
  'დამუშავების პროცესშია',
  'ტესტირების პროცესშია',
  'იტესტება',
  'დაგეგმილია დამატება',
  'საპილოტე',
  'პროტოტიპ',
  'სიმულაცი',
  'სიმულირებულ',
  'ლაბორატორი',
];

const TEXT = /\.(html|xml|txt|css|js|svg|json|webmanifest)$/;

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Latin words need word boundaries; Georgian stems are matched as given. */
const PROCESS_PATTERNS = PROCESS_WORDS.map((w) => ({
  word: w,
  re: /[a-z]/i.test(w) ? new RegExp(`\\b${escapeRegExp(w)}\\b`, 'i') : new RegExp(escapeRegExp(w)),
}));

const hits = [];
for (const file of walk(root).filter((f) => TEXT.test(f))) {
  const text = readFileSync(file, 'utf8');
  // "Noto Sans Georgian" is the font family name, not a country reference.
  const haystack = text.replaceAll('Noto Sans Georgian', '').replaceAll('noto-sans-georgian', '');
  for (const needle of FORBIDDEN) {
    if (haystack.includes(needle)) hits.push(`${relative(root, file)}: "${needle}"`);
  }
  if (file.endsWith('.html')) {
    // Styles and scripts are code, not display text.
    const visible = haystack.replace(/<(style|script)\b[\s\S]*?<\/\1>/g, ' ');
    for (const { word, re } of PROCESS_PATTERNS) {
      if (re.test(visible)) hits.push(`${relative(root, file)}: process wording "${word}"`);
    }
  }
}

if (hits.length) {
  console.error(`Forbidden strings found (${hits.length}):\n  ${hits.join('\n  ')}`);
  process.exit(1);
}
console.log(`No forbidden strings in ${root}.`);
