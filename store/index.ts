import { configureStore } from '@reduxjs/toolkit';

import authReducer from '@/store/slices/authSlice';
import coursesReducer from '@/store/slices/coursesSlice';
import favouritesReducer from '@/store/slices/favouritesSlice';
import themeReducer from '@/store/slices/themeSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    courses: coursesReducer,
    favourites: favouritesReducer,
    theme: themeReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
