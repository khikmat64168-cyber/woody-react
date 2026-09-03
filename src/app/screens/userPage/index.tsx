// index.tsx
import { Box, Container, Stack } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import TelegramIcon from '@mui/icons-material/Telegram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import { Settings } from './Settings';
import '../../../css/userPage.css'; // Yangilangan CSS fayli
import { useGlobals } from '../../hooks/useGlobals';
import { useHistory } from 'react-router-dom';
import { serverApi } from '../../../lib/config';

export default function UserPage() {
  const history = useHistory();
  const { authMember } = useGlobals();

  // Agar foydalanuvchi tizimga kirmagan bo'lsa, bosh sahifaga yo'naltirish
  if (!authMember) {
    history.push('/');
    return null; // Yo'naltirilayotganda hech narsa ko'rsatmaslik
  }

  return (
    <div className={'user-page'}>
      <Container maxWidth="lg">
        <Stack className={'my-page-frame'}>
          <Stack className={'my-page-left'}>
            <Box className={'menu-name'}>Account Settings</Box>
            <Box className={'menu-content'}>
              <Settings />
            </Box>
          </Stack>

          <Stack className={'my-page-right'}>
            <Box className={'order-info-box'}>
              <Stack alignItems={'center'}>
                <div className={'order-user-img'}>
                  <img
                    src={
                      authMember?.clientImage
                        ? `${serverApi}/${authMember.clientImage}`
                        : '/icons/default-user.svg'
                    }
                    className={'order-user-avatar'}
                    alt="user avatar"
                  />
                  <div className={'order-user-icon-box'}>
                    <img
                      src={'/icons/user-badge.svg'}
                      alt="user badge"
                      width="20px"
                    />
                  </div>
                </div>
                <span className={'order-user-name'}>
                  {authMember?.clientNick}
                </span>
                <span className={'order-user-prof'}>
                  {authMember?.clientType}
                </span>
                <span className={'order-user-prof'}>
                  {authMember?.clientAddress
                    ? authMember.clientAddress
                    : 'Address not specified'}
                </span>
              </Stack>

              <Box className={'user-media-box'}>
                <FacebookIcon fontSize="small" />
                <InstagramIcon fontSize="small" />
                <TelegramIcon fontSize="small" />
                <YouTubeIcon fontSize="small" />
              </Box>

              <p className={'user-desc'}>
                {authMember?.clientDesc
                  ? authMember.clientDesc
                  : 'No description provided.'}
              </p>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
