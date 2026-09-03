import React from 'react';
// Material UI — layout uchun
import { Box, Container, Stack } from '@mui/material';

import { useSelector } from 'react-redux';
import { createSelector } from 'reselect';

import { retrievePopularFurnitures } from './selector';
import { Product } from '../../../lib/types/product';
import PopularFurnitureCard from './PopularFurnitureCard';

// Statik ma'lumotlar — hozir qo'lda, keyincha API dan keladi

/** REDUX SLICE & SELECTOR */

const popularFurnitureRetriever = createSelector(
  retrievePopularFurnitures,
  (popularFurnitures) => ({ popularFurnitures }),
);

export default function PopularFurnitures() {
  const { popularFurnitures } = useSelector(popularFurnitureRetriever);

  console.log('popularFurnitures:', popularFurnitures);

  return (
    <div className="popular-furnitures-frame">
      <Container>
        <Stack className="popular-section">
          {/* Section sarlavhasi */}
          <Box className="category-title">Popular Furnitures</Box>

          <Stack className="cards-frame">
            {/* list bo'sh emas → kartalar | bo'sh → "no-data" xabari */}
            {popularFurnitures.length !== 0 ? (
              popularFurnitures.map((product: Product) => (
                <PopularFurnitureCard key={product._id} product={product} />
              ))
            ) : (
              // list bo'sh bo'lganda ko'rinadigan xabar
              <Box className="no-data">Popular products are not available!</Box>
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
