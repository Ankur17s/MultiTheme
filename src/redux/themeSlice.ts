import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export type Theme = "Theme 1" | "Theme 2" | "Theme 3";

const getInitialTheme = (): Theme => {
  const stored = localStorage.getItem("app-theme");
  return (stored as Theme) || "Theme 1";
};

const themeSlice = createSlice({
  name: "theme",
  initialState: {
    currentTheme: getInitialTheme(),
  },
  reducers: {
    setTheme(state, action: PayloadAction<Theme>) {
      state.currentTheme = action.payload;
      localStorage.setItem("app-theme", action.payload);
    },
  },
});

export const { setTheme } = themeSlice.actions;
export default themeSlice.reducer;
