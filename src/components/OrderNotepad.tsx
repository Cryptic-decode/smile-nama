"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Minus,
  Plus,
  Trash2,
  Check,
} from "lucide-react";
import { useOrder } from "@/contexts/OrderContext";
import { FlameIcon } from "@/components/FlameIcon";

export function OrderNotepad() {
  const {
    state,
    totalItems,
    totalPrice,
    updateQuantity,
    removeItem,
    updateNotes,
    clearOrder,
    closeNotepad,
    toggleNotepad,
    submitOrder,
    dismissConfirmation,
  } = useOrder();

  const [editingNotes, setEditingNotes] = useState<string | null>(null);
  const [noteText, setNoteText] = useState("");

  function handleStartNotes(lineId: string, currentNotes: string) {
    setEditingNotes(lineId);
    setNoteText(currentNotes);
  }

  function handleSaveNotes(lineId: string) {
    updateNotes(lineId, noteText);
    setEditingNotes(null);
    setNoteText("");
  }

  function formatPrice(price: number) {
    return `₦${price.toLocaleString()}`;
  }

  /* ─── Confirmation Screen ─── */
  if (state.orderConfirmed) {
    return (
      <AnimatePresence>
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#1A1A1A] to-[#0D0D0D] p-8 text-center shadow-2xl"
            initial={{ scale: 0.85, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 250, damping: 22 }}
          >
            {/* Ambient glow */}
            <div className="pointer-events-none absolute -top-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[#D44A26]/20 blur-3xl" />

            {/* Animated flame icon */}
            <motion.div
              className="mx-auto flex h-20 w-20 items-center justify-center"
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.1 }}
            >
              <div className="relative flex h-20 w-20 items-center justify-center">
                {/* Pulsing ring */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-[#D44A26]/30"
                  animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                />
                {/* Inner ring */}
                <motion.div
                  className="absolute inset-2 rounded-full border border-[#D44A26]/20"
                  animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                />
                {/* Flame container */}
                <motion.div
                  animate={{ scale: [1, 1.05, 1], y: [0, -2, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <FlameIcon className="h-10 w-10 text-[#D44A26]" />
                </motion.div>
              </div>
            </motion.div>

            {/* Success text */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              <h2 className="heading-font mt-4 text-2xl font-extrabold text-white">
                Order sizzling! 🔥
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/50">
                Your order <span className="font-bold text-[#D44A26]">{state.orderId}</span> is on the grill.
              </p>
              <p className="mt-1 text-xs text-white/30">
                We will reach out shortly to confirm your order.
              </p>
            </motion.div>

            {/* Order summary */}
            <motion.div
              className="mt-6 rounded-xl border border-white/5 bg-[#0A0A0A]/60 p-4 text-left backdrop-blur-sm"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <p className="text-xs font-semibold tracking-wider text-white/30 uppercase">
                Order Summary
              </p>
              <div className="mt-3 max-h-40 space-y-2 overflow-y-auto">
                {state.items.map((oi, idx) => (
                  <motion.div
                    key={oi.lineId}
                    className="flex justify-between text-sm"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + idx * 0.05, duration: 0.3 }}
                  >
                    <span className="text-white/60">
                      {oi.quantity}x {oi.item.name}
                      {oi.notes && (
                        <span className="ml-1 text-xs italic text-white/30">
                          ({oi.notes})
                        </span>
                      )}
                    </span>
                    <span className="font-medium text-white">
                      {formatPrice(oi.item.price * oi.quantity)}
                    </span>
                  </motion.div>
                ))}
              </div>
              <div className="mt-3 flex justify-between border-t border-white/5 pt-3 text-sm font-bold">
                <span className="text-white/70">Total</span>
                <span className="text-[#D44A26]">{formatPrice(totalPrice)}</span>
              </div>
            </motion.div>

            {/* Action */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.4 }}
            >
              <button
                type="button"
                onClick={dismissConfirmation}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D44A26] to-[#E05A35] px-8 py-3 text-sm font-bold text-white shadow-lg transition-all hover:from-[#D44A26]/90 hover:to-[#E05A35]/90 hover:shadow-xl hover:shadow-[#D44A26]/20"
              >
                Order Again
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <>
      {/* ─── Floating Order Bar ─── */}
      {totalItems > 0 && !state.isNotepadOpen && (
        <>
          {/* Mobile: Bottom bar */}
          <motion.button
            type="button"
            onClick={toggleNotepad}
            className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-between border-t border-white/10 bg-[#1A1A1A] px-4 py-3 shadow-2xl sm:hidden"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            whileTap={{ scale: 0.99 }}
            aria-label={`View order (${totalItems} items)`}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D44A26] text-xs font-bold text-white">
                {totalItems}
              </span>
              <span className="text-sm font-medium text-white/80">
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-white">{formatPrice(totalPrice)}</span>
              <span className="rounded-full bg-[#D44A26] px-4 py-1.5 text-xs font-bold text-white">
                View Order
              </span>
            </div>
          </motion.button>

          {/* Desktop: Split floating elements */}
          {/* Left trigger */}
          <motion.button
            type="button"
            onClick={toggleNotepad}
            className="fixed bottom-6 left-6 z-50 hidden items-center gap-2 rounded-full bg-[#D44A26] px-5 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#D44A26]/90 hover:shadow-xl sm:flex"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`View order (${totalItems} items)`}
          >
            Order ({totalItems})
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-xs font-bold">
              {totalItems}
            </span>
          </motion.button>

          {/* Right total */}
          <motion.div
            className="fixed bottom-6 right-6 z-50 hidden items-center gap-3 rounded-full border border-white/10 bg-[#1A1A1A] px-5 py-3 shadow-lg sm:flex"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <span className="text-sm font-bold text-white">{formatPrice(totalPrice)}</span>
            <button
              type="button"
              onClick={toggleNotepad}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D44A26] text-white transition-colors hover:bg-[#D44A26]/90"
              aria-label="View order details"
            >
              <span className="text-xs font-bold">View</span>
            </button>
          </motion.div>
        </>
      )}

      {/* ─── The Notepad ─── */}
      <AnimatePresence>
        {state.isNotepadOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeNotepad();
            }}
          >
            <motion.div
              className="relative w-full max-w-lg rounded-t-3xl border-t border-white/5 bg-[#0D0D0D] shadow-2xl"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              role="dialog"
              aria-modal="true"
              aria-label="Your order"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/5 px-6 py-4">
                <div className="flex items-center gap-2">
                  <h2 className="heading-font text-lg font-bold text-white">Your Order</h2>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white/60">
                    {totalItems} {totalItems === 1 ? "item" : "items"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeNotepad}
                  className="rounded-full p-2 text-white/30 transition-colors hover:bg-white/5 hover:text-white/60"
                  aria-label="Close order notepad"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Order items */}
              <div className="max-h-[50vh] overflow-y-auto px-6 py-4">
                {state.items.length === 0 ? (
                  <div className="py-10 text-center">
                    <p className="text-sm text-white/30">Your order pad is empty</p>
                    <p className="text-xs text-white/20">Add items from the menu to get started</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {state.items.map((oi) => (
                      <div
                        key={oi.lineId}
                        className="rounded-xl border border-white/5 bg-[#141414] p-4 transition-colors hover:border-white/10"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-white">
                              {oi.item.name}
                            </p>
                            <p className="text-xs text-white/30 capitalize">
                              {oi.item.category === "local-tea"
                                ? "Local Tea"
                                : oi.item.category}
                            </p>
                          </div>
                          <p className="whitespace-nowrap text-sm font-bold text-[#D44A26]">
                            {formatPrice(oi.item.price * oi.quantity)}
                          </p>
                        </div>

                        {/* Quantity controls */}
                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(oi.lineId, oi.quantity - 1)
                              }
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-white/40 transition-colors hover:border-[#D44A26]/30 hover:text-[#D44A26]"
                              aria-label={`Decrease quantity of ${oi.item.name}`}
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-8 text-center text-sm font-bold text-white">
                              {oi.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(oi.lineId, oi.quantity + 1)
                              }
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-white/40 transition-colors hover:border-[#D44A26]/30 hover:text-[#D44A26]"
                              aria-label={`Increase quantity of ${oi.item.name}`}
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="flex items-center gap-2">
                            {/* Notes button */}
                            {editingNotes === oi.lineId ? (
                              <button
                                type="button"
                                onClick={() => handleSaveNotes(oi.lineId)}
                                className="flex h-8 items-center gap-1 rounded-lg bg-[#4A7C59]/15 px-3 text-xs font-medium text-[#4A7C59] transition-colors hover:bg-[#4A7C59]/25"
                              >
                                <Check className="h-3 w-3" />
                                Save
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  handleStartNotes(oi.lineId, oi.notes)
                                }
                                className={`flex h-8 items-center gap-1 rounded-lg px-3 text-xs font-medium transition-colors ${
                                  oi.notes
                                    ? "bg-[#E8B84B]/15 text-[#E8B84B]"
                                    : "border border-white/10 text-white/40 hover:border-[#D44A26]/30 hover:text-[#D44A26]"
                                }`}
                              >
                                {oi.notes ? "Edit" : "Notes"}
                              </button>
                            )}

                            {/* Remove */}
                            <button
                              type="button"
                              onClick={() => removeItem(oi.lineId)}
                              className="flex h-8 w-8 items-center justify-center rounded-lg text-white/20 transition-colors hover:bg-red-500/10 hover:text-red-400"
                              aria-label={`Remove ${oi.item.name} from order`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Notes input */}
                        {editingNotes === oi.lineId && (
                          <div className="mt-2">
                            <input
                              type="text"
                              value={noteText}
                              onChange={(e) => setNoteText(e.target.value)}
                              placeholder="Any special requests? (spice level, extras, etc.)"
                              className="w-full rounded-lg border border-white/10 bg-[#0A0A0A] px-3 py-2 text-sm text-white placeholder:text-white/20 focus:border-[#D44A26] focus:outline-none focus:ring-1 focus:ring-[#D44A26]"
                              autoFocus
                              onKeyDown={(e) => {
                                if (e.key === "Enter")
                                  handleSaveNotes(oi.lineId);
                              }}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {state.items.length > 0 && (
                <div className="border-t border-white/5 px-6 py-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white/40">Subtotal</span>
                    <span className="heading-font text-xl font-bold text-[#D44A26]">
                      {formatPrice(totalPrice)}
                    </span>
                  </div>

                  <div className="mt-4 flex gap-3">
                    <button
                      type="button"
                      onClick={clearOrder}
                      className="flex-1 rounded-xl border border-white/10 py-3 text-sm font-semibold text-white/40 transition-all hover:border-red-500/20 hover:text-red-400"
                    >
                      Clear All
                    </button>
                    <button
                      type="button"
                      onClick={submitOrder}
                      className="flex-1 rounded-xl bg-[#D44A26] py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#D44A26]/90 hover:shadow-xl"
                    >
                      Place Order
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
