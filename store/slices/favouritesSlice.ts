import AsyncStorage from '@react-native-async-storage/async-storage';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { CourseItem } from '@/store/slices/coursesSlice';

type FavouritesState = {
  items: CourseItem[];
  loading: boolean;
  hydrated: boolean;
};

const STORAGE_KEY = '@campushub_favourites';

const initialState: FavouritesState = {
  items: [],
  loading: false,
  hydrated: false,
};

export const hydrateFavourites = createAsyncThunk('favourites/hydrate', async () => {
  const stored = await AsyncStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored) as CourseItem[];
  }
  return [];
});

export const addFavourite = createAsyncThunk(
  'favourites/add',
  async (course: CourseItem, { getState }) => {
    const state = getState() as { favourites: FavouritesState };
    const exists = state.favourites.items.some((item) => item.id === course.id);
    const updated = exists ? state.favourites.items : [...state.favourites.items, course];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  }
);

export const removeFavourite = createAsyncThunk(
  'favourites/remove',
  async (id: string, { getState }) => {
    const state = getState() as { favourites: FavouritesState };
    const updated = state.favourites.items.filter((item) => item.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  }
);

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(hydrateFavourites.pending, (state) => {
        state.loading = true;
      })
      .addCase(hydrateFavourites.fulfilled, (state, action: PayloadAction<CourseItem[]>) => {
        state.items = action.payload;
        state.loading = false;
        state.hydrated = true;
      })
      .addCase(hydrateFavourites.rejected, (state) => {
        state.loading = false;
        state.hydrated = true;
      })
      .addCase(addFavourite.fulfilled, (state, action: PayloadAction<CourseItem[]>) => {
        state.items = action.payload;
      })
      .addCase(removeFavourite.fulfilled, (state, action: PayloadAction<CourseItem[]>) => {
        state.items = action.payload;
      });
  },
});

export default favouritesSlice.reducer;
