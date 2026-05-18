const angka = [
  '',
  'satu',
  'dua',
  'tiga',
  'empat',
  'lima',
  'enam',
  'tujuh',
  'delapan',
  'sembilan',
  'sepuluh',
  'sebelas',
];

export function penyebut(n: number): string {
  n = Math.floor(Math.abs(n));

  if (n < 12) {
    return angka[n];
  }

  if (n < 20) {
    return `${penyebut(n - 10)} belas`;
  }

  if (n < 100) {
    return `${penyebut(Math.floor(n / 10))} puluh ${penyebut(n % 10)}`;
  }

  if (n < 200) {
    return `seratus ${penyebut(n - 100)}`;
  }

  if (n < 1000) {
    return `${penyebut(Math.floor(n / 100))} ratus ${penyebut(n % 100)}`;
  }

  if (n < 2000) {
    return `seribu ${penyebut(n - 1000)}`;
  }

  if (n < 1000000) {
    return `${penyebut(Math.floor(n / 1000))} ribu ${penyebut(
      n % 1000
    )}`;
  }

  if (n < 1000000000) {
    return `${penyebut(Math.floor(n / 1000000))} juta ${penyebut(
      n % 1000000
    )}`;
  }

  if (n < 1000000000000) {
    return `${penyebut(Math.floor(n / 1000000000))} miliar ${penyebut(
      n % 1000000000
    )}`;
  }

  if (n < 1000000000000000) {
    return `${penyebut(
      Math.floor(n / 1000000000000)
    )} triliun ${penyebut(n % 1000000000000)}`;
  }

  return 'angka terlalu besar';
}