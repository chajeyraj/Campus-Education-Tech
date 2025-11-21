import AsyncStorage from '@react-native-async-storage/async-storage';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ThemeMode = 'light' | 'dark';

type ThemeState = {
  mode: ThemeMode;
  ready: boolean;
};

const STORAGE_KEY = '@campushub_theme';

const initialState: ThemeState = {
  mode: 'light',
  ready: false,
};

export const loadThemePreference = createAsyncThunk('theme/hydrate', async () => {
  const stored = await AsyncStorage.getItem(STORAGE_KEY);
  if (stored) {
    return stored as ThemeMode;
  }
  return 'light' as ThemeMode;
});

export const toggleTheme = createAsyncThunk(
  'theme/toggle',
  async (_, { getState }) => {
    const state = getState() as { theme: ThemeState };
    const nextMode: ThemeMode = state.theme.mode === 'light' ? 'dark' : 'light';
    await AsyncStorage.setItem(STORAGE_KEY, nextMode);
    return nextMode;
  }
);

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme(state, action: PayloadAction<ThemeMode>) {
      state.mode = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadThemePreference.fulfilled, (state, action: PayloadAction<ThemeMode>) => {
        state.mode = action.payload;
        state.ready = true;
      })
      .addCase(loadThemePreference.rejected, (state) => {
        state.ready = true;
      })
      .addCase(toggleTheme.fulfilled, (state, action: PayloadAction<ThemeMode>) => {
        state.mode = action.payload;
      });
  },
});

export const { setTheme } = themeSlice.actions;
export default themeSlice.reducer;
