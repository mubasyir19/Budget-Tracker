import {
  addNewTransaction,
  deleteTransaction,
  getAllTransaction,
} from "@/services/finance";
import { Transaction, TransactionForm } from "@/types/transaction";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface TransactionStore {
  transactions: Transaction[];
  isLoadingStore: boolean;
  isErrorStore: string | null;

  // Action
  fetchTransaction: () => void;
  addTransaction: (input: TransactionForm) => void;
  deleteTransactionStore: (id: string) => void;
  clearError: () => void;
}

export const useTransactionStore = create<TransactionStore>()((set, get) => ({
  transactions: [],
  isLoadingStore: false,
  isErrorStore: null,
  fetchTransaction: async () => {
    set({ isLoadingStore: true, isErrorStore: null });
    const response = await getAllTransaction();
    set({
      transactions: response.data || [],
      isLoadingStore: false,
    });
  },
  addTransaction: async (transactionData: TransactionForm) => {
    set({ isLoadingStore: true, isErrorStore: null });
    const newTransaction = await addNewTransaction(transactionData);

    set((state) => ({
      transactions: [...state.transactions, newTransaction],
      isLoadingStore: false,
    }));
  },
  deleteTransactionStore: async (id: string) => {
    set({ isLoadingStore: true, isErrorStore: null });
    try {
      await deleteTransaction(id);

      set((state) => ({
        transactions: state.transactions.filter(
          (transaction) => transaction.id !== id,
        ),
        isLoadingStore: false,
      }));
    } catch (error) {
      set({
        isErrorStore: (error as Error).message,
        isLoadingStore: false,
      });
      throw error;
    }
  },
  clearError: () => set({ isErrorStore: null }),
}));
