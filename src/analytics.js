// @flow

export function track(eventName: string, eventData?: Object): void {
  if (typeof window !== 'undefined' && window.umami) {
    window.umami.track(eventName, eventData);
  }
}

// Letter ranges used to name the main script of a text. Order only matters for
// ties. 'han' covers Chinese and Japanese kanji, which cannot be told apart.
const SCRIPTS = [
  ['latin', /[A-Za-zÀ-ɏ]/g],
  ['han', /[㐀-䶿一-鿿]/g],
  ['kana', /[぀-ヿ]/g],
  ['hangul', /[ᄀ-ᇿ가-힯]/g],
  ['cyrillic', /[Ѐ-ӿ]/g],
  ['arabic', /[؀-ۿ]/g],
  ['devanagari', /[ऀ-ॿ]/g],
];

// Describes a wallpaper text without sending it. The text can hold phone
// numbers, emails and passwords, so only these derived values go to Umami.
export function describeText(text: string): { textLength: number, lineCount: number, script: string } {
  let script = 'none';
  let best = 0;
  for (const [name, pattern] of SCRIPTS) {
    const count = (text.match(pattern) || []).length;
    if (count > best) {
      best = count;
      script = name;
    }
  }
  if (best === 0 && text.trim()) {
    script = 'other';
  }
  const lineCount = text.split('\n').filter(line => line.trim()).length;
  return { textLength: text.length, lineCount, script };
}
