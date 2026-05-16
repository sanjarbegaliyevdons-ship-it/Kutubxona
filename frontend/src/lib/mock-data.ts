// Mock data va lokal store. Backend o'rniga modul-ichi state.
export type BookStatus = "available" | "low" | "out";

export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  available: number;
  total: number;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  role: "Talaba" | "O'qituvchi" | "Tashqi";
  activeLoans: number;
}

export interface BorrowRecord {
  id: string;
  bookId: string;
  bookTitle: string;
  userId: string;
  userName: string;
  borrowedAt: string; // ISO date
  dueAt: string; // ISO date
  returned: boolean;
  returnedAt?: string;
}

const today = new Date();
const iso = (d: Date) => d.toISOString().slice(0, 10);
const offset = (days: number) => {
  const d = new Date(today);
  d.setDate(d.getDate() + days);
  return iso(d);
};

export const books: Book[] = [
  { id: "b1", title: "O'tkan kunlar", author: "Abdulla Qodiriy", category: "Roman", available: 4, total: 6 },
  { id: "b2", title: "Mehrobdan chayon", author: "Abdulla Qodiriy", category: "Roman", available: 2, total: 5 },
  { id: "b3", title: "Sariq devni minib", author: "Xudoyberdi To'xtaboyev", category: "Bolalar", available: 7, total: 8 },
  { id: "b4", title: "Shum bola", author: "G'afur G'ulom", category: "Hikoya", available: 0, total: 4 },
  { id: "b5", title: "Yulduzli tunlar", author: "Pirimqul Qodirov", category: "Tarixiy", available: 3, total: 5 },
  { id: "b6", title: "Sarob", author: "Abdulla Qahhor", category: "Roman", available: 1, total: 3 },
  { id: "b7", title: "Algoritmlar asoslari", author: "Thomas Cormen", category: "Texnik", available: 5, total: 5 },
  { id: "b8", title: "Atomic Habits", author: "James Clear", category: "Psixologiya", available: 2, total: 4 },
];

export const users: User[] = [
  { id: "u1", name: "Aliyev Sardor", phone: "+998 90 123 45 67", role: "Talaba", activeLoans: 2 },
  { id: "u2", name: "Karimova Dilnoza", phone: "+998 91 234 56 78", role: "Talaba", activeLoans: 1 },
  { id: "u3", name: "Yusupov Bekzod", phone: "+998 93 345 67 89", role: "O'qituvchi", activeLoans: 0 },
  { id: "u4", name: "Rahimova Malika", phone: "+998 94 456 78 90", role: "Talaba", activeLoans: 3 },
  { id: "u5", name: "Ismoilov Javohir", phone: "+998 97 567 89 01", role: "Tashqi", activeLoans: 1 },
  { id: "u6", name: "To'xtayeva Sevara", phone: "+998 99 678 90 12", role: "O'qituvchi", activeLoans: 0 },
];

export const borrows: BorrowRecord[] = [
  { id: "br1", bookId: "b1", bookTitle: "O'tkan kunlar", userId: "u1", userName: "Aliyev Sardor", borrowedAt: offset(-10), dueAt: offset(4), returned: false },
  { id: "br2", bookId: "b2", bookTitle: "Mehrobdan chayon", userId: "u2", userName: "Karimova Dilnoza", borrowedAt: offset(-20), dueAt: offset(-6), returned: false },
  { id: "br3", bookId: "b3", bookTitle: "Sariq devni minib", userId: "u4", userName: "Rahimova Malika", borrowedAt: offset(-3), dueAt: offset(11), returned: false },
  { id: "br4", bookId: "b8", bookTitle: "Atomic Habits", userId: "u5", userName: "Ismoilov Javohir", borrowedAt: offset(-15), dueAt: offset(-1), returned: false },
  { id: "br5", bookId: "b5", bookTitle: "Yulduzli tunlar", userId: "u1", userName: "Aliyev Sardor", borrowedAt: offset(-2), dueAt: offset(12), returned: false },
  { id: "br6", bookId: "b6", bookTitle: "Sarob", userId: "u4", userName: "Rahimova Malika", borrowedAt: offset(-25), dueAt: offset(-11), returned: false },
  { id: "br7", bookId: "b4", bookTitle: "Shum bola", userId: "u4", userName: "Rahimova Malika", borrowedAt: offset(-1), dueAt: offset(13), returned: false },
  { id: "br8", bookId: "b7", bookTitle: "Algoritmlar asoslari", userId: "u3", userName: "Yusupov Bekzod", borrowedAt: offset(-30), dueAt: offset(-16), returned: true, returnedAt: offset(-14) },
];

export const categories = ["Roman", "Hikoya", "Bolalar", "Tarixiy", "Texnik", "Psixologiya", "She'riyat"];

export function bookStatus(b: Book): BookStatus {
  if (b.available === 0) return "out";
  if (b.available <= 2) return "low";
  return "available";
}

export function isOverdue(r: BorrowRecord): boolean {
  if (r.returned) return false;
  return new Date(r.dueAt) < new Date(iso(today));
}
