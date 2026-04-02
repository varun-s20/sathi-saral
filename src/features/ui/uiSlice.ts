import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface UIState {
  sidebarCollapsed: boolean;
  notificationCount: number;
  activeMenu: string;
}

const initialState: UIState = {
  sidebarCollapsed: false,
  notificationCount: 5,
  activeMenu: 'Gamification',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    setSidebarCollapsed(state, action: PayloadAction<boolean>) {
      state.sidebarCollapsed = action.payload;
    },
    setNotificationCount(state, action: PayloadAction<number>) {
      state.notificationCount = action.payload;
    },
    setActiveMenu(state, action: PayloadAction<string>) {
      state.activeMenu = action.payload;
    },
  },
});

export const { toggleSidebar, setSidebarCollapsed, setNotificationCount, setActiveMenu } = uiSlice.actions;
export default uiSlice.reducer;
