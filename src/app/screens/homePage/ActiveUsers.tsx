import { Box, Container, Stack } from '@mui/material';
import Card from '@mui/joy/Card';
import { CssVarsProvider, Typography } from '@mui/joy';
import CardOverflow from '@mui/joy/CardOverflow';
import AspectRatio from '@mui/joy/AspectRatio';

import { useSelector } from 'react-redux';
import { createSelector } from 'reselect';

import { retrievePopularFurnitures, retrieveTopUsers } from './selector';
import { Product } from '../../../lib/types/product';
import { ProductCollection } from '../../../lib/enums/product.enum';
import { serverApi } from '../../../lib/config';
import { Client } from '../../../lib/types/client';

/** REDUX SLICE & SELECTOR */

const topUsersRetriever = createSelector(retrieveTopUsers, (topUsers) => ({
  topUsers,
}));

export default function ActiveUsers() {
  const { topUsers } = useSelector(topUsersRetriever);
  return (
    <div className={'active-users-frame'}>
      <Container>
        <Stack className={'main'}>
          <Box className={'category-title'}>Active Users</Box>
          <Stack className={'cards-frame'}>
            <CssVarsProvider>
              {topUsers.length !== 0 ? (
                topUsers.map((client: Client) => {
                  const imagePath = client.clientImage
                    ? `${serverApi}/${client.clientImage}`
                    : '/icons/default-user.svg';
                  return (
                    <Card
                      key={client._id}
                      variant="outlined"
                      className={'card'}
                    >
                      <CardOverflow>
                        <AspectRatio ratio="1">
                          <img src={imagePath} alt="" />
                        </AspectRatio>
                      </CardOverflow>
                      <CardOverflow className={'nickname-box'}>
                        <Typography className={'client-nickname'}>
                          {client.clientNick}
                        </Typography>
                      </CardOverflow>
                    </Card>
                  );
                })
              ) : (
                <Box className="no-data">No Active Users!</Box>
              )}
            </CssVarsProvider>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
