import { Transaction } from "@/types";
import { PayloadAction, createSlice } from "@reduxjs/toolkit";

type TransactionsState = {
  transactions: Transaction[];
};

const initState: TransactionsState = {
  transactions: [],
};

const transactionSlice = createSlice({
  name: "transactions",
  initialState: initState,
  reducers: {
    setTransactions(state, payload: PayloadAction<Transaction[]>) {
      state.transactions = payload.payload;
    },
  },
});

export default transactionSlice.reducer;

export const { setTransactions } = transactionSlice.actions;
