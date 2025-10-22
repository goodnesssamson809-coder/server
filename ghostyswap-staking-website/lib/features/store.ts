import { configureStore } from "@reduxjs/toolkit";
import stakingSlice from "@/lib/features/staking/staking-slice";
import transactionSlice from "@/lib/features/transactions/transaction-slice";
import unstakeModalSlice from "@/lib/features/modals/unstake-modal-slice";

export const store = configureStore({
  reducer: {
    transactionSlice,
    stakingSlice,
    unstakeModalSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
