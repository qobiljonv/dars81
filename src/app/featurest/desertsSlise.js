import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  deserts: [],
  totalPrise: 0,
  totalamount: 0,
};

const desertsSlice = createSlice({
  name: "deserts",
  initialState,
  reducers: {
    addDesert: (state, { payload }) => {
      desertsSlice.caseReducers.calculateTotal;
    },
    removeDesert: (state, { payload }) => {
      desertsSlice.caseReducers.calculateTotal;
    },
    clearDesert: (state, { payload }) => {
      desertsSlice.caseReducers.calculateTotal;
    },
    calculateTotal: (state) => {},
  },
});

export const { addDesert, clearDesert, removeDesert } = desertsSlice.actions;

export default desertsSlice.reducer;
