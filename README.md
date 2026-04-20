# React JSX Lab

## Deskripsi
Project ini merupakan implementasi dasar React menggunakan JSX menggunakan Vite sebagai build tool untuk memahami konsep dasar React, meliputi:

- Functional Component
- Rendering ke DOM
- Dynamic Data
- Render List
- Reusable Component

Project ini dibuat sesuai instruksi lab dan menggunakan tooling modern React.

---

## Teknologi yang Digunakan

- HTML5
- JavaScript
- React 18
- ReactDOM
- Vite

---

## Struktur Project

```text
react-jsx-lab/
├── src/
│   ├── App.jsx
│   ├── Item.jsx
│   └── main.jsx
├── public/
├── dist/        (muncul setelah build)
├── package.json
├── package-lock.json
└── README.md
```

---

## Fitur yang Diimplementasikan

### Step 1 — Functional Component

Membuat komponen React dasar:

```javascript
function App() {
return <h1>Hello, React with JSX!</h1>;
}
```

---

### Step 2 — Render ke DOM

Render komponen ke halaman menggunakan:

```javascript
ReactDOM.createRoot(...).render(<App />);
```

---

### Step 3 — Konfigurasi Build

Menjalankan build project:

```bash
npm run build
```

Output:

```text
dist/
```

---

### Step 4 — Menjalankan React

Menjalankan development server:

```bash
npm run dev
```

---

### Step 5 — Dynamic Data

Menggunakan data dinamis:

```javascript
const name = "Yuna";
```

Output:

Hello, Yuna!

---

### Step 6 — Render List

Menampilkan daftar menggunakan:

```javascript
items.map()
```

Output:

- Item 1
- Item 2
- Item 3

---

### Step 7 — Reusable Component

Membuat komponen:

```javascript
function Item(props){
return <li>{props.name}</li>;
}
```

Digunakan melalui:

```javascript
<Item key={index} name={item} />
```

---

## Output Final

Aplikasi menghasilkan tampilan:

```text
Hello, Yuna!

Welcome to React with JSX.

My Items

• Item 1
• Item 2
• Item 3
```

---

## Cara Menjalankan Project

Install dependency:

```bash
npm install
```

Jalankan project:

```bash
npm run dev
```

Buka:

```text
http://localhost:5173
```

---

## Build Project

Jalankan:

```bash
npm run build
```

Hasil build akan masuk ke folder:

```text
dist/
```

---

## Validasi Hasil

- Step 4: React JSX berhasil tampil
- Step 5: Data dinamis berhasil tampil
- Step 6: List berhasil dirender
- Step 7: Reusable component berhasil digunakan

Semua requirement lab telah terpenuhi.

---

## Author

Yuna