import { useEffect, useState } from "react";
import { getSummaryTransaction } from "@/services/finance";
import { useTransactionStore } from "@/stores/transactionStore";

export const useSummary = () => {
  const [summary, setSummary] = useState({
    balance: 0,
    totalIncome: 0,
    totalExpense: 0,
  });

  const { transactions } = useTransactionStore(); // ambil transaksi dari store

  const fetchSummary = async () => {
    const response = await getSummaryTransaction();
    setSummary(response.data);
  };

  useEffect(() => {
    fetchSummary();
  }, [transactions]); // refetch setiap kali transaksi berubah

  return { summary, fetchSummary };
};
