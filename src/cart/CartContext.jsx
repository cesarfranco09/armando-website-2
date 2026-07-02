import { createContext, useContext, useEffect, useMemo, useReducer, useState } from "react";
import { PACKAGES } from "../data/menu";

const CartContext = createContext(null);
const STORAGE_KEY = "heaven-sweets-cart-v1";

function reducer(state, action) {
  switch (action.type) {
    case "add": {
      const item = action.item;
      // merge identical lines (same package, candies, chamoy)
      const key = (it) => `${it.packageId}|${[...it.candies].sort().join(",")}|${it.chamoy}|${it.escarchado ? 1 : 0}`;
      const existing = state.find((it) => key(it) === key(item));
      if (existing) {
        return state.map((it) =>
          it.id === existing.id ? { ...it, qty: it.qty + item.qty } : it
        );
      }
      return [...state, item];
    }
    case "remove":
      return state.filter((it) => it.id !== action.id);
    case "setQty":
      if (action.qty < 1) return state.filter((it) => it.id !== action.id);
      return state.map((it) => (it.id === action.id ? { ...it, qty: action.qty } : it));
    case "clear":
      return [];
    default:
      return state;
  }
}

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, loadInitial);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dialogPackage, setDialogPackage] = useState(null); // package being configured
  const [dialogPreselect, setDialogPreselect] = useState([]); // candy ids to preselect

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const api = useMemo(() => {
    const count = items.reduce((n, it) => n + it.qty, 0);
    const total = items.reduce((n, it) => n + it.qty * it.price, 0);
    return {
      items,
      count,
      total,
      drawerOpen,
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
      dialogPackage,
      dialogPreselect,
      openDialog: (pkgId, preselect = []) => {
        setDialogPreselect(preselect);
        setDialogPackage(PACKAGES.find((p) => p.id === pkgId) ?? null);
      },
      closeDialog: () => {
        setDialogPackage(null);
        setDialogPreselect([]);
      },
      add: (item) =>
        dispatch({ type: "add", item: { ...item, id: crypto.randomUUID() } }),
      remove: (id) => dispatch({ type: "remove", id }),
      setQty: (id, qty) => dispatch({ type: "setQty", id, qty }),
      clear: () => dispatch({ type: "clear" }),
    };
  }, [items, drawerOpen, dialogPackage, dialogPreselect]);

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
