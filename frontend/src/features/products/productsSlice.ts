import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ProductCategory } from '../../types/product';

interface ProductsState {
  selectedCategory: ProductCategory | 'All';
  searchQuery: string;
}

const initialState: ProductsState = {
  selectedCategory: 'All',
  searchQuery: '',
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSelectedCategory: (state, action: PayloadAction<ProductCategory | 'All'>) => {
      state.selectedCategory = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
  },
});

export const { setSelectedCategory, setSearchQuery } = productsSlice.actions;
export default productsSlice.reducer;
