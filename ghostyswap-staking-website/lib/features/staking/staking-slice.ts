import { StakePlan } from "@/types";
import { type PayloadAction, createSlice } from "@reduxjs/toolkit";

type StakingState = {
  staked: number;
  totalEarned: number;
  staking: StakePlan[];
  refreshRequested: boolean;
};

const initialState: StakingState = {
  staked: 0,
  totalEarned: 0,
  staking: [],
  refreshRequested: false,
};

const stakingSlice = createSlice({
  name: "staking",
  initialState: initialState,
  reducers: {
    setWidgets(state, action: PayloadAction<Omit<StakingState, "staking">>) {
      state.staked = action.payload.staked;
      state.totalEarned = action.payload.totalEarned;
    },
    setPlans(state, action: PayloadAction<StakePlan[]>) {
      state.staking = action.payload;
    },
    requestStakingRefresh(state) {
      state.refreshRequested = !state.refreshRequested;
    },
  },
});

export const { setWidgets, setPlans, requestStakingRefresh } =
  stakingSlice.actions;
export default stakingSlice.reducer;
