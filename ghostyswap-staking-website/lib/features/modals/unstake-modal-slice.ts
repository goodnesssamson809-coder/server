import { StakePlan } from "@/types";
import { type PayloadAction, createSlice } from "@reduxjs/toolkit";

const unstakeModalSlice = createSlice({
  name: "unstakeModal",
  initialState: {
    isOpen: false,
    selectedRow: {
      id: "",
      title: "",
      endDate: "",
      months: 0,
      apy: 0,
      staked: "",
      rewards: "",
    },
  },
  reducers: {
    openUnstakeModal: (state) => {
      state.isOpen = true;
    },
    closeUnstakeModal: (state) => {
      state.isOpen = false;
    },
    setSelectedRow(state, action: PayloadAction<StakePlan>) {
      state.selectedRow = action.payload;
    },
  },
});

export const { openUnstakeModal, closeUnstakeModal, setSelectedRow } =
  unstakeModalSlice.actions;
export default unstakeModalSlice.reducer;
