import { describeText } from './analytics';

test('describeText reports length, lines and main script without the text', () => {
  expect(describeText('')).toEqual({ textLength: 0, lineCount: 0, script: 'none' });
  expect(describeText('Hello\n\nworld')).toEqual({ textLength: 12, lineCount: 2, script: 'latin' });
  expect(describeText('专注是第一进步力').script).toBe('han');
  expect(describeText('おはよう').script).toBe('kana');
  expect(describeText('안녕하세요').script).toBe('hangul');
  expect(describeText('Привет').script).toBe('cyrillic');
  expect(describeText('12345 !!!').script).toBe('other');
  expect(Object.keys(describeText('+1 555 0100'))).not.toContain('text');
});
