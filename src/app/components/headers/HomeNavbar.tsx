import {
  Box,
  Button,
  Container,
  ListItemIcon,
  Menu,
  MenuItem,
  Stack,
} from '@mui/material';
import { LogoutOutlined as Logout } from '@mui/icons-material';
import { NavLink, useLocation } from 'react-router-dom';
import Basket from './Basket';
import { useEffect, useState } from 'react';
import { CartItem } from '../../../lib/types/search';
import { useGlobals } from '../../hooks/useGlobals';
import { serverApi } from '../../../lib/config';
import Hero from '../../screens/homePage/Hero';

import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

interface HomeNavbar {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
  setSignupOpen: (isOpen: boolean) => void;
  setLoginOpen: (isOpen: boolean) => void;
  handleLogoutClick: (e: React.MouseEvent<HTMLElement>) => void;
  anchorEl: HTMLElement | null;
  handleCloseLogout: () => void;
  handleLogoutRequest: () => void;
}

export default function HomeNavbar(props: HomeNavbar) {
  const {
    cartItems,
    onAdd,
    onDelete,
    onDeleteAll,
    onRemove,
    setSignupOpen,
    setLoginOpen,
    handleLogoutClick,
    anchorEl,
    handleCloseLogout,
    handleLogoutRequest,
  } = props;
  const { authMember } = useGlobals();

  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setVisible(latest > 100);
  });
  /**. HANDLERS */

  return (
    <>
      <div className="home-navbar">
        <motion.div
          animate={{
            width: visible ? 'fit-content' : '100%',
            borderRadius: visible ? '999px' : '0px',
            backdropFilter: visible ? 'blur(10px)' : 'none',
            boxShadow: visible ? '0 4px 20px rgba(0,0,0,0.15)' : 'none',
            y: visible ? 12 : 0,
          }}
          transition={{ type: 'spring', stiffness: 200, damping: 40 }}
          style={{
            position: 'fixed',
            top: 0,
            left: '50%',
            translateX: '-50%',
            zIndex: 50,
            maxWidth: '95vw',
            overflow: 'hidden',
          }}
        >
          <Container
            className="navbar-container"
            sx={{
              width: visible ? 'auto' : '100%',
              px: visible ? '56px' : undefined,
            }}
          >
            <Stack className="menu">
              <Box>
                <NavLink to="/">
                  <img className="brand-logo" src="/icons/iconmainn.svg" />
                </NavLink>
              </Box>
              <Stack className="links">
                <Box className={'hover-line'}>
                  <NavLink to="/" activeClassName={'underline'}>
                    Home
                  </NavLink>
                </Box>
                <Box className={'hover-line'}>
                  <NavLink to="/products" activeClassName={'underline'}>
                    Products
                  </NavLink>
                </Box>
                {authMember ? (
                  <Box className={'hover-line'}>
                    <NavLink to="/orders" activeClassName={'underline'}>
                      Orders
                    </NavLink>
                  </Box>
                ) : (
                  true
                )}
                {authMember ? (
                  <Box className={'hover-line'}>
                    <NavLink to="/member-page" activeClassName={'underline'}>
                      My Page
                    </NavLink>
                  </Box>
                ) : null}
                <Box className={'hover-line'}>
                  <NavLink to="/help" activeClassName={'underline'}>
                    About Us
                  </NavLink>
                </Box>
                <Basket
                  cartItems={cartItems}
                  onAdd={onAdd}
                  onRemove={onRemove}
                  onDelete={onDelete}
                  onDeleteAll={onDeleteAll}
                />
                {!authMember ? (
                  <>
                    <Box>
                      <Button
                        variant="outlined"
                        className="nav-auth-btn"
                        onClick={() => setSignupOpen(true)}
                        sx={{ mr: 1 }}
                      >
                        Sign Up
                      </Button>
                    </Box>
                    <Box>
                      <Button
                        variant="outlined"
                        className="nav-auth-btn"
                        onClick={() => setLoginOpen(true)}
                      >
                        Login
                      </Button>
                    </Box>
                  </>
                ) : (
                  <img
                    className="user-avatar"
                    src={
                      authMember?.clientImage
                        ? `${serverApi}/${authMember?.clientImage}`
                        : '/icons/default-user.svg'
                    }
                    aria-haspopup={'true'}
                    onClick={handleLogoutClick}
                  />
                )}
                <Menu
                  anchorEl={anchorEl}
                  id="account-menu"
                  open={Boolean(anchorEl)}
                  onClose={handleCloseLogout}
                  onClick={handleCloseLogout}
                  PaperProps={{
                    elevation: 0,
                    sx: {
                      overflow: 'visible',
                      filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                      mt: 1.5,
                      '& .MuiAvatar-root': {
                        width: 32,
                        height: 32,
                        ml: -0.5,
                        mr: 1,
                      },
                      '&:before': {
                        content: '""',
                        display: 'block',
                        position: 'absolute',
                        top: 0,
                        right: 14,
                        width: 10,
                        height: 10,
                        bgcolor: 'background.paper',
                        transform: 'translateY(-50%) rotate(45deg)',
                        zIndex: 0,
                      },
                    },
                  }}
                  transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                  anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                >
                  <MenuItem onClick={handleLogoutRequest}>
                    <ListItemIcon>
                      <Logout fontSize="small" style={{ color: 'blue' }} />
                    </ListItemIcon>
                    Logout
                  </MenuItem>
                </Menu>
              </Stack>
            </Stack>
          </Container>
        </motion.div>
      </div>
      <Hero />
    </>
  );
}
