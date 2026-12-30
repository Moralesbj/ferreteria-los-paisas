import type { StoredCartLine } from "@/types/cart";

const STORAGE_KEY = "ferreteria-los-paisas:carrito:v1";
export const MAX_QUANTITY = 999;

const emptyCart: StoredCartLine[] = [];
const listeners = new Set<() => void>();
let snapshot: StoredCartLine[] | null = null;

function parse(raw: string | null): StoredCartLine[] {
  if (!raw) return emptyCart;
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return emptyCart;
    return data.filter(
      (line): line is StoredCartLine =>
        typeof line?.productId === "string" &&
        Number.isInteger(line?.quantity) &&
        line.quantity > 0 &&
        line.quantity <= MAX_QUANTITY,
    );
  } catch {
    return emptyCart;
  }
}

function read(): StoredCartLine[] {
  try {
    return parse(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return emptyCart; // Almacenamiento bloqueado por el navegador
  }
}

function notify() {
  listeners.forEach((listener) => listener());
}

function handleStorage(event: StorageEvent) {
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  snapshot = parse(event.newValue);
  notify();
}

/** Almacén externo compatible con useSyncExternalStore; sincroniza pestañas. */
export const cartStorage = {
  subscribe(listener: () => void) {
    if (listeners.size === 0) window.addEventListener("storage", handleStorage);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) window.removeEventListener("storage", handleStorage);
    };
  },
  getSnapshot: () => (snapshot ??= read()),
  getServerSnapshot: () => emptyCart,
  update(updater: (lines: StoredCartLine[]) => StoredCartLine[]) {
    snapshot = updater(cartStorage.getSnapshot());
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      // Sin almacenamiento el carrito sigue funcionando durante la visita
    }
    notify();
  },
};
