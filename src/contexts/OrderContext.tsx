"use client";

import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  type ReactNode,
} from "react";
import type { MenuItem } from "@/lib/constants";

/* ─── Types ─── */

export type OrderItem = {
  /** Unique line id (for multiple of same item) */
  lineId: string;
  /** The menu item */
  item: MenuItem;
  /** Quantity of this line */
  quantity: number;
  /** Optional notes for this line (e.g. "extra spicy", "no onions") */
  notes: string;
};

type OrderState = {
  items: OrderItem[];
  isNotepadOpen: boolean;
  orderConfirmed: boolean;
  orderId: string | null;
};

type OrderAction =
  | { type: "ADD_ITEM"; payload: { item: MenuItem } }
  | { type: "REMOVE_ITEM"; payload: { lineId: string } }
  | { type: "UPDATE_QUANTITY"; payload: { lineId: string; quantity: number } }
  | { type: "UPDATE_NOTES"; payload: { lineId: string; notes: string } }
  | { type: "CLEAR_ORDER" }
  | { type: "TOGGLE_NOTEPAD" }
  | { type: "OPEN_NOTEPAD" }
  | { type: "CLOSE_NOTEPAD" }
  | { type: "SUBMIT_ORDER" }
  | { type: "DISMISS_CONFIRMATION" };

/* ─── Helpers ─── */

function generateLineId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/* ─── Reducer ─── */

function orderReducer(state: OrderState, action: OrderAction): OrderState {
  switch (action.type) {
    case "ADD_ITEM": {
      // Check if an identical item (same id, no notes) already exists
      const existing = state.items.find(
        (oi) => oi.item.id === action.payload.item.id && oi.notes === "",
      );
      if (existing) {
        return {
          ...state,
          items: state.items.map((oi) =>
            oi.lineId === existing.lineId
              ? { ...oi, quantity: oi.quantity + 1 }
              : oi,
          ),
          isNotepadOpen: true,
        };
      }
      return {
        ...state,
        items: [
          ...state.items,
          {
            lineId: generateLineId(),
            item: action.payload.item,
            quantity: 1,
            notes: "",
          },
        ],
        isNotepadOpen: true,
      };
    }

    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((oi) => oi.lineId !== action.payload.lineId),
      };

    case "UPDATE_QUANTITY":
      if (action.payload.quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(
            (oi) => oi.lineId !== action.payload.lineId,
          ),
        };
      }
      return {
        ...state,
        items: state.items.map((oi) =>
          oi.lineId === action.payload.lineId
            ? { ...oi, quantity: action.payload.quantity }
            : oi,
        ),
      };

    case "UPDATE_NOTES":
      return {
        ...state,
        items: state.items.map((oi) =>
          oi.lineId === action.payload.lineId
            ? { ...oi, notes: action.payload.notes }
            : oi,
        ),
      };

    case "CLEAR_ORDER":
      return { ...state, items: [], isNotepadOpen: false };

    case "TOGGLE_NOTEPAD":
      return { ...state, isNotepadOpen: !state.isNotepadOpen };

    case "OPEN_NOTEPAD":
      return { ...state, isNotepadOpen: true };

    case "CLOSE_NOTEPAD":
      return { ...state, isNotepadOpen: false };

    case "SUBMIT_ORDER": {
      const id = `SNL-${Date.now().toString(36).toUpperCase()}`;
      return { ...state, orderConfirmed: true, orderId: id, isNotepadOpen: false };
    }

    case "DISMISS_CONFIRMATION":
      return {
        ...state,
        items: [],
        orderConfirmed: false,
        orderId: null,
      };

    default:
      return state;
  }
}

/* ─── Context ─── */

type OrderContextValue = {
  state: OrderState;
  addItem: (item: MenuItem) => void;
  removeItem: (lineId: string) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  updateNotes: (lineId: string, notes: string) => void;
  clearOrder: () => void;
  toggleNotepad: () => void;
  openNotepad: () => void;
  closeNotepad: () => void;
  submitOrder: () => void;
  dismissConfirmation: () => void;
  totalItems: number;
  totalPrice: number;
};

const OrderContext = createContext<OrderContextValue | null>(null);

const initialState: OrderState = {
  items: [],
  isNotepadOpen: false,
  orderConfirmed: false,
  orderId: null,
};

/* ─── Provider ─── */

export function OrderProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(orderReducer, initialState);

  const addItem = useCallback((item: MenuItem) => {
    dispatch({ type: "ADD_ITEM", payload: { item } });
  }, []);

  const removeItem = useCallback((lineId: string) => {
    dispatch({ type: "REMOVE_ITEM", payload: { lineId } });
  }, []);

  const updateQuantity = useCallback((lineId: string, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { lineId, quantity } });
  }, []);

  const updateNotes = useCallback((lineId: string, notes: string) => {
    dispatch({ type: "UPDATE_NOTES", payload: { lineId, notes } });
  }, []);

  const clearOrder = useCallback(() => {
    dispatch({ type: "CLEAR_ORDER" });
  }, []);

  const toggleNotepad = useCallback(() => {
    dispatch({ type: "TOGGLE_NOTEPAD" });
  }, []);

  const openNotepad = useCallback(() => {
    dispatch({ type: "OPEN_NOTEPAD" });
  }, []);

  const closeNotepad = useCallback(() => {
    dispatch({ type: "CLOSE_NOTEPAD" });
  }, []);

  const submitOrder = useCallback(() => {
    dispatch({ type: "SUBMIT_ORDER" });
  }, []);

  const dismissConfirmation = useCallback(() => {
    dispatch({ type: "DISMISS_CONFIRMATION" });
  }, []);

  const totalItems = state.items.reduce((sum, oi) => sum + oi.quantity, 0);
  const totalPrice = state.items.reduce(
    (sum, oi) => sum + oi.item.price * oi.quantity,
    0,
  );

  return (
    <OrderContext.Provider
      value={{
        state,
        addItem,
        removeItem,
        updateQuantity,
        updateNotes,
        clearOrder,
        toggleNotepad,
        openNotepad,
        closeNotepad,
        submitOrder,
        dismissConfirmation,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

/* ─── Hook ─── */

export function useOrder(): OrderContextValue {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error("useOrder must be used within an OrderProvider");
  }
  return ctx;
}
