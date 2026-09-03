import React from 'react';
import { Box, Container, Stack } from '@mui/material';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const Footers = styled.footer`
  width: 100%;
  background: #4a2810; /* Fits the overall warm dark wood theme */
  color: #f4e8c1; /* Soft cream/sand text */
  padding: 60px 0 30px;
  border-top: 1px solid rgba(224, 169, 109, 0.2);

  .foot-desc-txt {
    margin-top: 18px;
    font-size: 14px;
    line-height: 1.6;
    color: #d1bc9d;
    font-family: 'Inter', sans-serif;
  }

  .sns-context {
    display: flex;
    gap: 16px;
    margin-top: 20px;

    img {
      width: 20px;
      height: 20px;
      cursor: pointer;
      opacity: 0.8;
      transition:
        transform 0.2s,
        opacity 0.2s;
      filter: brightness(0) invert(90%) sepia(20%) saturate(1000%)
        hue-rotate(340deg);

      &:hover {
        opacity: 1;
        transform: translateY(-2px);
      }
    }
  }

  .foot-category-title {
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #e0a96d; /* Golden-copper accent */
    margin-bottom: 20px;
  }

  .foot-category-link {
    display: flex;
    flex-direction: column;
    gap: 12px;

    a {
      color: #d1bc9d;
      text-decoration: none;
      font-size: 22px;
      transition: color 0.2s ease;

      &:hover {
        color: #ffffff;
      }
    }
  }

  .find-us {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 12px;
    font-size: 14px;
    color: #d1bc9d;

    span {
      font-weight: 700;
      color: #e0a96d;
    }
  }

  .copyright-txt {
    text-align: center;
    margin-top: 25px;
    font-size: 13px;
    color: #a38c71;
  }
`;

export default function Footer() {
  const authMember = null;

  return (
    <Footers>
      <Container maxWidth="lg">
        <Stack
          flexDirection={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          gap={4}
        >
          {/* BRAND AND ABOUT */}
          <Stack style={{ maxWidth: '320px' }}>
            <Box>
              <img
                width="150px"
                src="/icons/Footer1.svg"
                alt="Woody Home Logo"
              />
            </Box>
            <Box className="foot-desc-txt">
              Woody Home — a harmony of natural solid wood and modern minimalist
              design. Crafting high-quality, elegant furniture for your ideal
              home space.
            </Box>
            <Box className="sns-context">
              <img src="/icons/facebook.svg" alt="Facebook" />
              <img src="/icons/twitter.svg" alt="Twitter" />
              <img src="/icons/instagram.svg" alt="Instagram" />
              <img src="/icons/youtube.svg" alt="YouTube" />
            </Box>
          </Stack>

          {/* NAVIGATION AND CONTACT */}
          <Stack flexDirection="row" gap={{ xs: 6, sm: 10 }}>
            <Stack>
              <Box className="foot-category-title">Categories</Box>
              <Box className="foot-category-link">
                <Link to="/">Home</Link>
                <Link to="/products">Products</Link>
                {authMember && <Link to="/orders">Orders</Link>}
                <Link to="/help">Help</Link>
              </Box>
            </Stack>

            <Stack>
              <Box className="foot-category-title">Contact Us</Box>
              <Box className="foot-category-link">
                <Box className="find-us">
                  <span>L.</span>
                  <div>Chilanzar, Tashkent, UZ</div>
                </Box>
                <Box className="find-us">
                  <span>P.</span>
                  <div>+998 71 200 00 00</div>
                </Box>
                <Box className="find-us">
                  <span>E.</span>
                  <div>info@woodyhome.com</div>
                </Box>
                <Box className="find-us">
                  <span>H.</span>
                  <div>09:00 – 18:00 (Daily)</div>
                </Box>
              </Box>
            </Stack>
          </Stack>
        </Stack>

        {/* DIVIDER LINE */}
        <Box
          sx={{
            borderBottom: '1px solid rgba(224, 169, 109, 0.2)',
            width: '100%',
            mt: '45px',
          }}
        />

        <Box className="copyright-txt">
          © {new Date().getFullYear()} Woody Home. All rights reserved.
        </Box>
      </Container>
    </Footers>
  );
}
