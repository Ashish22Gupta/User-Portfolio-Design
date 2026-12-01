const USERS_KEY = 'ud.users';
const SESSION_KEY = 'ud.session';

const read = (storage, key, fallback) => {
  try {
    const raw = storage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const write = (storage, key, value) => {
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};

const remove = (storage, key) => {
  try {
    storage.removeItem(key);
  } catch {
  }
};

const STORAGE_ERROR =
  'Could not save to this browser (storage is full or blocked). Try a smaller profile photo.';

export const normalizeEmail = (email) => email.trim().toLowerCase();

const randomSalt = () => {
  const bytes = new Uint8Array(16);
  window.crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
};

export async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  if (window.crypto?.subtle) {
    const digest = await window.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
  }
  let h = 2166136261;
  data.forEach((byte) => {
    h ^= byte;
    h = Math.imul(h, 16777619);
  });
  return `fnv-${(h >>> 0).toString(16)}`;
}

const toPublic = ({ passwordHash, salt, ...rest }) => rest;
const getUsers = () => read(localStorage, USERS_KEY, {});

export function getUser(email) {
  const record = getUsers()[normalizeEmail(email)];
  return record ? toPublic(record) : null;
}

export async function registerUser({ username, email, password, profileImage }) {
  const key = normalizeEmail(email);
  const users = getUsers();
  if (users[key]) {
    throw new Error('An account with this email already exists. Please sign in instead.');
  }
  const salt = randomSalt();
  users[key] = {
    username: username.trim(),
    email: key,
    profileImage: profileImage || null,
    salt,
    passwordHash: await hashPassword(password, salt),
  };
  if (!write(localStorage, USERS_KEY, users)) throw new Error(STORAGE_ERROR);
  return toPublic(users[key]);
}

export async function verifyPassword(email, password) {
  const record = getUsers()[normalizeEmail(email)];
  if (!record) return false;
  return (await hashPassword(password, record.salt)) === record.passwordHash;
}

export async function authenticate(email, password) {
  const record = getUsers()[normalizeEmail(email)];
  if (!record) throw new Error('No account found for this email. Please sign up first.');
  if ((await hashPassword(password, record.salt)) !== record.passwordHash) {
    throw new Error('Incorrect password. Please try again.');
  }
  return toPublic(record);
}

export async function updateUser(email, { username, profileImage, newPassword }) {
  const key = normalizeEmail(email);
  const users = getUsers();
  const record = users[key];
  if (!record) throw new Error('Account not found.');

  record.username = username.trim();
  record.profileImage = profileImage || null;
  if (newPassword) {
    record.salt = randomSalt();
    record.passwordHash = await hashPassword(newPassword, record.salt);
  }
  if (!write(localStorage, USERS_KEY, users)) throw new Error(STORAGE_ERROR);
  return toPublic(record);
}

export function saveSession(email, remember) {
  clearSession();
  const key = normalizeEmail(email);
  write(remember ? localStorage : sessionStorage, SESSION_KEY, key);
}

export function loadSession() {
  const email = read(localStorage, SESSION_KEY, null) ?? read(sessionStorage, SESSION_KEY, null);
  return email ? getUser(email) : null;
}

export function clearSession() {
  remove(localStorage, SESSION_KEY);
  remove(sessionStorage, SESSION_KEY);
}
