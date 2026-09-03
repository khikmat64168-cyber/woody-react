import { createSlice } from '@reduxjs/toolkit';
import { HomePageState } from '../../../lib/types/screen';

const initialState: HomePageState = {
  topUsers: [],
  popularFurnitures: [],
  newFurnitures: [],
};

const homePageSlice = createSlice({
  name: 'homePage',
  initialState,
  reducers: {
    setPopularFurnitures: (state, action) => {
      state.popularFurnitures = action.payload;
    },
    setNewFurnitures: (state, action) => {
      state.newFurnitures = action.payload;
    },
    setTopUsers: (state, action) => {
      state.topUsers = action.payload;
    },
  },
});

export const { setPopularFurnitures, setNewFurnitures, setTopUsers } =
  homePageSlice.actions;

const HomePageReducor = homePageSlice.reducer;
export default HomePageReducor;
