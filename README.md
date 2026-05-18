# terbilang-id

> Convert numbers into Indonesian words effortlessly 🇮🇩

[![npm version](https://img.shields.io/npm/v/terbilang-id)](https://www.npmjs.com/package/terbilang-id)
[![npm downloads](https://img.shields.io/npm/dm/terbilang-id)](https://www.npmjs.com/package/terbilang-id)
[![license](https://img.shields.io/npm/l/terbilang-id)](LICENSE)

Simple, lightweight, and fully typed utility to convert numbers into Indonesian text.

---

## ✨ Features

- 🇮🇩 Indonesian number spelling
- 🔢 Decimal support
- ➖ Negative number support
- 🔠 Multiple casing options
- ⚡ Zero dependency
- 📦 TypeScript support
- 🧪 Fully tested with Vitest

---

## 📦 Installation

```bash
npm install terbilang-id
```

```bash
yarn add terbilang-id
```

```bash
pnpm add terbilang-id
```

---

## 🚀 Usage

### Basic

```ts
import { terbilang } from 'terbilang-id';

terbilang(12);
```

Output:

```txt
dua belas
```

---

### Thousands

```ts
terbilang(12500);
```

Output:

```txt
dua belas ribu lima ratus
```

---

### Millions

```ts
terbilang(1500000);
```

Output:

```txt
satu juta lima ratus ribu
```

---

### Billions

```ts
terbilang(1500000000);
```

Output:

```txt
satu miliar lima ratus juta
```

---

### Trillions

```ts
terbilang(1000000000000);
```

Output:

```txt
satu triliun
```

---

### Decimal Support

```ts
terbilang(12.5);
```

Output:

```txt
dua belas koma lima
```

---

### Negative Number

```ts
terbilang(-99);
```

Output:

```txt
minus sembilan puluh sembilan
```

---

## 🔠 Casing Options

### Uppercase

```ts
terbilang(1000, {
  casing: 'upper',
});
```

Output:

```txt
SERIBU
```

---

### Capitalize

```ts
terbilang(1000, {
  casing: 'capitalize',
});
```

Output:

```txt
Seribu
```

---

## ⚙️ API

### `terbilang(value, options?)`

| Parameter | Type | Description |
|---|---|---|
| value | `number` | Number to convert |
| options | `TerbilangOptions` | Optional configuration |

---

### `TerbilangOptions`

| Option | Type | Default |
|---|---|---|
| casing | `'lower' \| 'upper' \| 'capitalize'` | `'lower'` |

---

## 🧪 Running Tests

```bash
npm run test
```

---

## 🛠 Development

```bash
npm run build
```

```bash
npm run dev
```

---

## 📂 Project Structure

```txt
src/
├── converter.ts
├── index.ts
└── types.ts
```

---

## 🔥 Future Plans

- Multi-language support
- Currency extension package
- Reverse parser (`fromTerbilang`)
- Browser playground
- Roman numeral utilities

---

## 🤝 Contributing

Contributions are welcome!

Feel free to open issues or submit pull requests.

---

## 📄 License

MIT License © 2026 Egho Pratama