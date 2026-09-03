import { createSelector } from '@reduxjs/toolkit';
import { AppRootState } from '../../../lib/types/screen';
import HomePage from '.';

const selectHomPage = (state: AppRootState) => state.homePage;

export const retrievePopularFurnitures = createSelector(
  selectHomPage,
  (HomePage) => HomePage.popularFurnitures,
);

export const retrieveNewFurnitures = createSelector(
  selectHomPage,
  (HomePage) => HomePage.newFurnitures,
);

export const retrieveTopUsers = createSelector(
  selectHomPage,
  (HomePage) => HomePage.topUsers,
);
