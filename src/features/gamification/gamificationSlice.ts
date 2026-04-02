import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Reward {
  id: string;
  event: string;
  rewardWith: string;
  isTimeBound: boolean;
}

export interface GamificationState {
  isGamificationEnabled: boolean;
  selectedMilestones: string[];
  rewards: Reward[];
  isRewardModalOpen: boolean;
  rewardEvent: string;
  rewardWith: string;
  isTimeBound: boolean;
  rewardCreated: boolean;
}

const initialState: GamificationState = {
  isGamificationEnabled: false,
  selectedMilestones: [],
  rewards: [],
  isRewardModalOpen: false,
  rewardEvent: "",
  rewardWith: "",
  isTimeBound: false,
  rewardCreated: false,
};

const gamificationSlice = createSlice({
  name: "gamification",
  initialState,
  reducers: {
    // enableGamification(state) {
    //   state.isGamificationEnabled = true;
    // },
    enableGamificationAndOpenModal: (state) => {
      state.isGamificationEnabled = true;
      state.isRewardModalOpen = true;
    },
    disableGamification(state) {
      state.isGamificationEnabled = false;
    },
    toggleMilestone(state, action: PayloadAction<string>) {
      const milestoneId = action.payload;
      if (state.selectedMilestones.includes(milestoneId)) {
        state.selectedMilestones = state.selectedMilestones.filter(
          (id) => id !== milestoneId,
        );
      } else {
        state.selectedMilestones.push(milestoneId);
      }
    },
    // openRewardModal(state) {
    //   state.isRewardModalOpen = true;
    // },
    closeRewardModal(state) {
      state.isRewardModalOpen = false;
      state.rewardEvent = "";
      state.rewardWith = "";
      state.isTimeBound = false;
    },
    createRewardSuccess(state) {
      state.isRewardModalOpen = false;
      state.rewardEvent = "";
      state.rewardWith = "";
      state.isTimeBound = false;
      state.rewardCreated = true;
    },
    dismissRewardCreated(state) {
      state.rewardCreated = false;
    },
    setRewardEvent(state, action: PayloadAction<string>) {
      state.rewardEvent = action.payload;
    },
    setRewardWith(state, action: PayloadAction<string>) {
      state.rewardWith = action.payload;
    },
    toggleTimeBound(state) {
      state.isTimeBound = !state.isTimeBound;
    },
  },
});

export const {
  // enableGamification,
  enableGamificationAndOpenModal,
  disableGamification,
  toggleMilestone,
  // openRewardModal,
  closeRewardModal,
  createRewardSuccess,
  dismissRewardCreated,
  setRewardEvent,
  setRewardWith,
  toggleTimeBound,
} = gamificationSlice.actions;
export default gamificationSlice.reducer;
