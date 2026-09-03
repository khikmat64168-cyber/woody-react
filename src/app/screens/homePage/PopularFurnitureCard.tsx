import React from 'react';
import { Stack } from '@mui/material';
import Card from '@mui/joy/Card';
import CardCover from '@mui/joy/CardCover';
import CardContent from '@mui/joy/CardContent';
import CardOverflow from '@mui/joy/CardOverflow';
import Typography from '@mui/joy/Typography';
import { CssVarsProvider } from '@mui/joy/styles';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';

import { Product } from '../../../lib/types/product';
import { serverApi } from '../../../lib/config';
import { useTilt } from '../../hooks/useTilt';

interface PopularFurnitureCardProps {
  product: Product;
}

export default function PopularFurnitureCard({
  product,
}: PopularFurnitureCardProps) {
  const { ref, style, onMouseMove, onMouseLeave } = useTilt();

  const imagePath = product.productImages?.[0]
    ? `${serverApi}/${product.productImages[0]}`
    : '/img/default-product.jpg';

  return (
    <CssVarsProvider>
      <Card
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={style}
        className={'card'}
      >
        <CardCover>
          <img src={imagePath} alt="" />
        </CardCover>

        <CardCover className={'card-cover'} />

        <CardContent sx={{ justifyContent: 'flex-end' }}>
          <Stack
            flexDirection={'row'}
            justifyContent={'space-around'}
            sx={{ width: '260px' }}
          >
            <Typography
              level="h2"
              fontSize="lg"
              textColor="#fff"
              mb={1}
              sx={{
                display: 'block',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
              noWrap
            >
              {product.productName}
            </Typography>

            <Typography
              sx={{
                fontWeight: 'md',
                color: 'neutral.300',
                alignItems: 'center',
                display: 'flex',
              }}
            >
              {product.productViews}
              <VisibilityIcon sx={{ fontSize: 25, marginLeft: '5px' }} />
            </Typography>
          </Stack>
        </CardContent>

        <CardOverflow
          sx={{
            display: 'flex',
            gap: 1.5,
            py: 1.5,
            px: 'var(--Card-padding)',
            borderTop: '1px solid',
            height: '60px',
            width: '290px',
          }}
        >
          <Typography
            startDecorator={<DescriptionOutlinedIcon />}
            textColor="neutral.300"
            sx={{
              display: 'block',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
            noWrap
          >
            {product.productDesc}
          </Typography>
        </CardOverflow>
      </Card>
    </CssVarsProvider>
  );
}
