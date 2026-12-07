import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// STEP 1: Create Async Thunk

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",

  async () => {
    const response = await fetch(
      "https://fakestoreapi.com/products"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await response.json();

    return data;
  }
);

// STEP 2: Initial State

const initialState = {
  products: [],
  loading: false,
  error: null,
};

// STEP 3: Create Slice

const productSlice = createSlice({
  name: "products",

  initialState,

  reducers: {},

  // STEP 4: Handle API States

  extraReducers: (builder) => {
    builder

      // API Request Started
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // API Request Successful
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })

      // API Request Failed
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default productSlice.reducer;