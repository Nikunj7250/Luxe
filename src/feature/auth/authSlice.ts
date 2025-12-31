import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface User {
  email: string;
}

interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  user: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  token: null,
  user: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    /** Login start */
    loginStart(state) {
      state.loading = true;
      state.error = null;
    },

    /** Login success */
    loginSuccess(
      state,
      action: PayloadAction<{ token: string; user: User }>
    ) {
      state.isAuthenticated = true;
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.loading = false;
    },

    /** Login failed */
    loginFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },

    /** Auto login from storage */
    restoreSession(
      state,
      action: PayloadAction<{ token: string; user: User }>
    ) {
      state.isAuthenticated = true;
      state.token = action.payload.token;
      state.user = action.payload.user;
    },

    /** Logout */
    logout(state) {
      state.isAuthenticated = false;
      state.token = null;
      state.user = null;
      state.loading = false;
      state.error = null;
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  restoreSession,
  logout,
} = authSlice.actions;

export default authSlice.reducer;
