import React from 'react';
import { Box, Stack, Button, Typography } from '@mui/material';
import { useHistory } from 'react-router-dom';
import { keyframes } from '@mui/material/styles';
import NorthEastIcon from '@mui/icons-material/NorthEast';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';

const pulse = keyframes`
  0% { transform: scale(1); opacity: 1; }
  75%, 100% { transform: scale(2.2); opacity: 0; }
`;

export default function Hero() {
  const history = useHistory();

  const scrollToNewFurnitures = () => {
    document
      .getElementById('new-furnitures-section')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className={'hero-frame'}>
      <Box sx={{ width: '100%', px: { xs: 2, sm: 3, md: 6 } }}>
        {/* Hero Main Banner */}
        <Box
          sx={{
            position: 'relative',
            borderRadius: '24px',
            overflow: 'hidden',
            bgcolor: '#1C1917',
            color: '#fff',
            minHeight: { xs: 420, md: 520 },
            display: 'flex',
            alignItems: 'flex-end',
            p: { xs: 4, md: 7 },
            mb: 4,
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.4)',
          }}
        >
          <Box
            component="img"
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1600&auto=format&fit=crop"
            alt="Modern Minimalist Interior"
            sx={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.6,
              transition: 'transform 0.7s ease',
              '&:hover': { transform: 'scale(1.05)' },
            }}
          />

          <Stack
            direction="row"
            alignItems="center"
            spacing={1.5}
            sx={{
              position: 'absolute',
              top: '33%',
              left: '50%',
              transform: 'translateX(-50%)',
              backdropFilter: 'blur(12px)',
              bgcolor: 'rgba(255,255,255,0.2)',
              border: '1px solid rgba(255,255,255,0.4)',
              borderRadius: '16px',
              px: 1.5,
              py: 1,
              display: { xs: 'none', md: 'flex' },
              cursor: 'pointer',
              transition: 'background-color 0.3s',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
            }}
          >
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                bgcolor: '#34d399',
                position: 'relative',
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '50%',
                  bgcolor: '#34d399',
                  animation: `${pulse} 1.5s cubic-bezier(0,0,0.2,1) infinite`,
                },
              }}
            />
            <Typography sx={{ fontSize: '0.75rem' }}>
              Oak Lounge Armchair — <b>$420</b>
            </Typography>
          </Stack>

          <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 640 }}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
              sx={{
                bgcolor: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(12px)',
                px: 1.5,
                py: 0.5,
                borderRadius: '999px',
                width: 'fit-content',
                mb: 2,
                color: '#e7e5e4',
              }}
            >
              <AutoAwesomeIcon sx={{ fontSize: 16, color: '#fbbf24' }} />
              <Typography sx={{ fontSize: '0.75rem' }}>
                New Collection 2026
              </Typography>
            </Stack>

            <Typography
              sx={{
                fontFamily: 'serif',
                fontWeight: 300,
                fontSize: { xs: '2.2rem', md: '3.5rem' },
                lineHeight: 1.15,
                mb: 2,
              }}
            >
              Crafted like art, <br />
              <Box
                component="span"
                sx={{ fontStyle: 'italic', fontWeight: 400 }}
              >
                designed for living.
              </Box>
            </Typography>

            <Typography
              sx={{
                color: '#d6d3d1',
                fontSize: { xs: '0.875rem', md: '1rem' },
                mb: 3,
                maxWidth: 480,
                lineHeight: 1.6,
              }}
            >
              The warmth of natural wood meets a unique harmony of modern
              minimalist forms.
            </Typography>

            <Stack direction="row" flexWrap="wrap" gap={2}>
              <Button
                onClick={scrollToNewFurnitures}
                endIcon={<NorthEastIcon sx={{ fontSize: 18 }} />}
                sx={{
                  bgcolor: '#C86D51',
                  color: '#fff',
                  px: 3.5,
                  py: 1.7,
                  borderRadius: '999px',
                  fontWeight: 500,
                  fontSize: '0.875rem',
                  textTransform: 'none',
                  '&:hover': { bgcolor: '#b35d43' },
                }}
              >
                Explore Recently added Collection
              </Button>
              <Button
                onClick={() => history.push('/products')}
                startIcon={<RemoveRedEyeIcon sx={{ fontSize: 18 }} />}
                sx={{
                  bgcolor: 'rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#fff',
                  px: 3.5,
                  py: 1.7,
                  borderRadius: '999px',
                  fontWeight: 500,
                  fontSize: '0.875rem',
                  textTransform: 'none',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' },
                }}
              >
                Shopping
              </Button>
            </Stack>
          </Box>
        </Box>

        {/* Bento Grid Showcase */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
            gap: 3,
            mb: 4,
          }}
        >
          <Box
            sx={{
              bgcolor: '#fff',
              p: 3,
              borderRadius: '24px',
              border: '1px solid rgba(214,211,209,0.7)',
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              gap: 3,
              alignItems: 'center',
              boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
              transition: 'box-shadow 0.3s',
              '&:hover': { boxShadow: '0 4px 12px rgba(0,0,0,0.08)' },
            }}
          >
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop"
              alt="Minimalist Sofa"
              sx={{
                width: { xs: '100%', md: '50%' },
                height: 256,
                objectFit: 'cover',
                borderRadius: '16px',
              }}
            />
            <Stack spacing={1}>
              <Typography
                sx={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: '#C86D51',
                }}
              >
                Top Choice
              </Typography>
              <Typography
                sx={{ fontFamily: 'serif', fontSize: '1.5rem', fontWeight: 500 }}
              >
                Nordic Velvet Sofa
              </Typography>
              <Typography
                sx={{ color: '#78716c', fontSize: '0.875rem', lineHeight: 1.6 }}
              >
                Premium fabric with a solid walnut wood foundation.
              </Typography>
              <Typography sx={{ fontSize: '1.25rem', fontWeight: 700, pt: 1 }}>
                $1,250
              </Typography>
            </Stack>
          </Box>

          <Box
            sx={{
              bgcolor: '#1C1917',
              color: '#fff',
              p: 4,
              borderRadius: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <Stack spacing={1}>
              <Typography
                sx={{
                  fontFamily: 'serif',
                  fontWeight: 300,
                  fontSize: '1.125rem',
                  color: '#d6d3d1',
                }}
              >
                Quality Standard
              </Typography>
              <Typography sx={{ fontFamily: 'serif', fontSize: '1.5rem' }}>
                100% Sustainably Sourced Natural Wood
              </Typography>
            </Stack>
            <Box sx={{ pt: 4 }}>
              <Box
                component="a"
                href="/help"
                onClick={(e) => {
                  e.preventDefault();
                  history.push('/help');
                }}
                sx={{
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: '#a8a29e',
                  borderBottom: '1px solid #57534e',
                  pb: 0.5,
                  textDecoration: 'none',
                  cursor: 'pointer',
                  '&:hover': { color: '#fff' },
                }}
              >
                Learn About Materials →
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </div>
  );
}
