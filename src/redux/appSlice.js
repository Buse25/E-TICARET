import { createSlice } from '@reduxjs/toolkit';

const initialState = { loading: false };

export const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {},         // action yoksa boş bırakılabilir
  // extraReducers: {}  // kullanmıyorsan bunu da kaldırabilirsin
});

export default appSlice.reducer;
