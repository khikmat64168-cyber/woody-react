import React from 'react';
import { Box, Container, Stack } from '@mui/material';

import { useSelector } from 'react-redux';
import { createSelector } from 'reselect';

import { retrieveNewFurnitures } from './selector';
import { Product } from '../../../lib/types/product';
import NewFurnitureCard from './NewFurnitureCard';

// Statik ma'lumotlar — hozir qo'lda, keyincha API dan keladi

/** REDUX SLICE & SELECTOR */

const newFurnituresRetriever = createSelector(
  retrieveNewFurnitures,
  (newFurnitures) => ({
    newFurnitures,
  }),
);

export default function NewFurnitures() {
  const { newFurnitures } = useSelector(newFurnituresRetriever);

  console.log('popularFurnitures:', newFurnitures);

  return (
    <div id="new-furnitures-section" className={'new-products-frame'}>
      <Container>
        <Stack className={'main'}>
          <Box className={'category-title'}>Recent Collection</Box>
          <Stack className={'cards-frame'}>
            {newFurnitures.length !== 0 ? (
              newFurnitures.map((product: Product) => (
                <NewFurnitureCard key={product._id} product={product} />
              ))
            ) : (
              <Box className="no-data">New products are not available!</Box>
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
