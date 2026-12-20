import { createSlice } from '@reduxjs/toolkit';
import { logOut } from '../auth/operations';

const filterSlice = createSlice({
  name: 'filter',
  initialState: '',
  reducers: {
    changeFilter: (_, action) => action.payload,
  },
  extraReducers: builder => {
    builder.addCase(logOut.fulfilled, () => '');
  },
});

export const { changeFilter } = filterSlice.actions;
export const filterReducer = filterSlice.reducer;
