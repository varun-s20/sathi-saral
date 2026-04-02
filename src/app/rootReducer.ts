import { combineReducers } from '@reduxjs/toolkit';
import uiReducer from '../features/ui/uiSlice';
import gamificationReducer from '../features/gamification/gamificationSlice';

const rootReducer = combineReducers({
  ui: uiReducer,
  gamification: gamificationReducer,
});

export default rootReducer;
