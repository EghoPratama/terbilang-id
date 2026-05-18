import { penyebut } from './converter';
import type { TerbilangOptions } from './types';

function applyCasing(
  text: string,
  casing: TerbilangOptions['casing']
) {
  switch (casing) {
    case 'upper':
      return text.toUpperCase();

    case 'capitalize':
      return text.replace(
        /\b\w/g,
        (char) => char.toUpperCase()
      );

    default:
      return text;
  }
}

function decimalToWords(decimal: string): string {
  const angka = [
    'nol',
    'satu',
    'dua',
    'tiga',
    'empat',
    'lima',
    'enam',
    'tujuh',
    'delapan',
    'sembilan',
  ];

  return decimal
    .split('')
    .map((digit) => angka[Number(digit)])
    .join(' ');
}

export function terbilang(
  value: number,
  options: TerbilangOptions = {}
): string {
  const {
    casing = 'lower',
  } = options;

  const isNegative = value < 0;

  const absoluteValue = Math.abs(value);

  const [integerPart, decimalPart] = absoluteValue
    .toString()
    .split('.');

  let result = '';

  if (isNegative) {
    result += 'minus ';
  }

  result +=
    Number(integerPart) === 0
        ? 'nol'
        : penyebut(Number(integerPart)).trim();

  if (decimalPart) {
    result += ` koma ${decimalToWords(decimalPart)}`;
  }

  return applyCasing(
    result
      .replace(/\s+/g, ' ')
      .trim(),
    casing
  );
}

export default terbilang;