import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import { rootReducer } from './reducers/rootReducer';
import type { RootState } from './reducers/rootReducer';

export const store = configureStore({
  reducer: rootReducer,
});

export type { RootState };
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
