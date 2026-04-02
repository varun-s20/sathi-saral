import { configureStore } from "@reduxjs/toolkit";
import gamificationReducer from "../features/gamification/gamificationSlice";
import uiReducer from "../features/ui/uiSlice";

export const store = configureStore({
  reducer: {
    gamification: gamificationReducer,
    ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
