import AsyncStorage from '@react-native-async-storage/async-storage';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

export type AuthUser = {
  id: number;
  name: string;
  email?: string;
  username?: string;
  token?: string;
};

type LoginPayload = {
  email: string;
  password: string;
};

type RegisterPayload = {
  name: string;
  email: string;
  password: string;
};

export type AuthState = {
  user: AuthUser | null;
  token: string | null;
  isLoggedIn: boolean;
  loading: boolean;
  error: string | null;
  hydrated: boolean;
};

const STORAGE_KEY = '@campushub_auth';
const USERS_KEY = '@campushub_users';

const initialState: AuthState = {
  user: null,
  token: null,
  isLoggedIn: false,
  loading: false,
  error: null,
  hydrated: false,
};

export const hydrateAuth = createAsyncThunk('auth/hydrate', async () => {
  const stored = await AsyncStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored) as Pick<AuthState, 'user' | 'isLoggedIn' | 'token'>;
  }
  return null;
});

export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }: LoginPayload, { rejectWithValue }) => {
    try {
      const storedUsers = (await AsyncStorage.getItem(USERS_KEY)) || '[]';
      const users: Array<{ id: number; name: string; email: string; password: string }> =
        JSON.parse(storedUsers);

      const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
      if (!found) {
        return rejectWithValue('Invalid email or password');
      }

      const user: AuthUser = { id: found.id, name: found.name, email: found.email };

      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ user, isLoggedIn: true, token: null })
      );

      return user;
    } catch (error) {
      return rejectWithValue('Login failed. Please try again.');
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async ({ name, email, password }: RegisterPayload, { rejectWithValue }) => {
    try {
      const raw = (await AsyncStorage.getItem(USERS_KEY)) || '[]';
      const users: Array<{ id: number; name: string; email: string; password: string }> =
        JSON.parse(raw);

      const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
      if (exists) {
        return rejectWithValue('Email already registered');
      }

      const newUser = { id: Date.now(), name, email, password };
      const updated = [...users, newUser];
      await AsyncStorage.setItem(USERS_KEY, JSON.stringify(updated));

      return { id: newUser.id, name: newUser.name, email: newUser.email } as AuthUser;
    } catch (error) {
      return rejectWithValue('Unable to register right now.');
    }
  }
);

export const logoutUser = createAsyncThunk('auth/logout', async () => {
  await AsyncStorage.removeItem(STORAGE_KEY);
  return true;
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError(state) {
      state.error = null;
    },
    // Synchronous update (name/email) if needed without async
    setUserProfile(state, action: PayloadAction<{ name?: string; email?: string }>) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(hydrateAuth.fulfilled, (state, action) => {
        if (action.payload) {
          state.user = action.payload.user ?? null;
          state.isLoggedIn = action.payload.isLoggedIn ?? false;
          state.token = action.payload.token ?? null;
        }
        state.hydrated = true;
      })
      .addCase(hydrateAuth.rejected, (state) => {
        state.hydrated = true;
      })
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action: PayloadAction<AuthUser>) => {
        state.loading = false;
        state.user = action.payload;
        state.isLoggedIn = true;
        state.token = action.payload.token ?? null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || 'Login failed';
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || 'Registration failed';
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isLoggedIn = false;
      })
      .addCase(updateUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUser.fulfilled, (state, action: PayloadAction<AuthUser>) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || 'Update failed';
      });
  },
});

// Async profile update thunk
export const updateUser = createAsyncThunk(
  'auth/updateUser',
  async (payload: { name?: string; email?: string }, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { auth: AuthState };
      const current = state.auth.user;
      if (!current) return rejectWithValue('No user in session');

      const updated: AuthUser = { ...current, ...payload };

      // Persist to storage (update stored snapshot)
      const storedRaw = (await AsyncStorage.getItem(STORAGE_KEY)) || null;
      if (storedRaw) {
        const storedObj = JSON.parse(storedRaw);
        const newStored = { ...storedObj, user: updated };
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newStored));
      }
      return updated;
    } catch (e) {
      return rejectWithValue('Failed to update profile');
    }
  }
);

export const { clearAuthError, setUserProfile } = authSlice.actions;
export default authSlice.reducer;
