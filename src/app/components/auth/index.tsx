import React, { useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Modal from '@material-ui/core/Modal';
import Backdrop from '@material-ui/core/Backdrop';
import Fade from '@material-ui/core/Fade';
import { Stack, TextField, Box, Button } from '@mui/material';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import { T } from '../../../lib/types/common';
import { Messages } from '../../../lib/config';
import { ClientInput } from '../../../lib/types/client';
import ClientService from '../../services/ClientService';
import { sweetErrorHandling } from '../../../lib/sweetAlert';
import { useGlobals } from '../../hooks/useGlobals';
import { ClientGender } from '../../../lib/enums/client.enum';

const useStyles = makeStyles((theme) => ({
  modal: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  paper: {
    backgroundColor: theme.palette.background.paper,
    border: '2px solid #000',
    boxShadow: theme.shadows[5],
    padding: theme.spacing(2, 2, 2),
  },
}));

interface AuthenticationModalProps {
  signupOpen: boolean;
  loginOpen: boolean;
  handleSignupClose: () => void;
  handleLoginClose: () => void;
}

export default function AuthenticationModal(props: AuthenticationModalProps) {
  const { signupOpen, loginOpen, handleSignupClose, handleLoginClose } = props;
  const classes = useStyles();
  const [clientNick, setClientNick] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');

  const [clientPassword, setClientPassword] = useState<string>('');

  const [clientGender, setClientGender] = useState<ClientGender | ''>('');

  const { setAuthMember } = useGlobals();

  const handleSignupRequest = async () => {
    try {
      console.log('inputs:', clientNick, clientPassword, clientPhone);
      const isFullfill =
        clientNick !== '' && clientPhone !== '' && clientPassword !== '';
      if (!isFullfill) throw new Error(Messages.error3);

      const signupInput: ClientInput = {
        clientNick: clientNick,
        clientPassword: clientPassword,
        clientPhone: clientPhone,
        clientGender: clientGender as ClientGender,
      };

      const client = new ClientService();
      const result = await client.signup(signupInput);

      // Saving Authenticated user

      setAuthMember(result);
      handleSignupClose();
    } catch (err) {
      console.log(err);
      handleSignupClose();
      sweetErrorHandling(err).then();
    }
  };

  const handleLoginRequest = async () => {
    try {
      console.log('inputs:', clientNick, clientPassword, clientPhone);
      const isFullfill = clientNick !== '' && clientPassword !== '';
      if (!isFullfill) throw new Error(Messages.error3);

      const loginInput: ClientInput = {
        clientNick: clientNick,
        clientPassword: clientPassword,
        clientPhone: '',
        clientGender: ClientGender.MALE,
      };

      const client = new ClientService();
      const result = await client.login(loginInput);

      setAuthMember(result);

      handleLoginClose();
    } catch (err) {
      console.log(err);
      handleLoginClose();
      sweetErrorHandling(err).then();
    }
  };

  /** HANDLERS **/

  const handleUsername = (e: T) => {
    console.log(e.target.value);
    setClientNick(e.target.value);
  };

  const handleClientPhone = (e: T) => {
    console.log(e.target.value);
    setClientPhone(e.target.value);
  };

  const handleClientPassword = (e: T) => {
    console.log(e.target.value);
    setClientPassword(e.target.value);
  };

  const handlePasswordKeyDown = (e: T) => {
    if (e.key === 'Enter' && signupOpen) {
      handleSignupRequest().then();
    } else if (e.key === 'Enter' && loginOpen) {
      handleLoginRequest().then();
    }
  };

  return (
    /** signup uchun  */
    <div>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        className={classes.modal}
        open={signupOpen}
        onClose={handleSignupClose}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
          sx: {
            backdropFilter: 'blur(8px)',
            backgroundColor: 'rgba(0, 0, 0, 0.75)',
          },
        }}
      >
        <Fade in={signupOpen}>
          <Stack
            direction={'row'}
            sx={{
              width: '850px',
              minHeight: '520px',
              backgroundColor: '#1c1917',
              borderRadius: '24px',
              border: '2px solid rgba(180, 83, 9, 0.3)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)',
              overflow: 'hidden',
            }}
          >
            {/* Chap Taraf: Vizual Rasm va Overlay Banner */}
            <Box
              sx={{
                width: '45%',
                position: 'relative',
                backgroundImage: 'url(/img/signup.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: { xs: 'none', md: 'flex' },
                flexDirection: 'column',
                justifyContent: 'space-between',
                p: 4,
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(to top, rgba(28, 25, 23, 0.95), rgba(0,0,0,0.3))',
                },
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  zIndex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <WorkspacePremiumIcon sx={{ color: '#f59e0b', fontSize: 20 }} />
                <span
                  style={{
                    color: '#f59e0b',
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                  }}
                >
                  Woody Inner Circle
                </span>
              </Box>

              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <h3
                  style={{
                    color: '#f5f5f4',
                    fontFamily: 'serif',
                    fontSize: '22px',
                    margin: '0 0 8px 0',
                  }}
                >
                  Crafted for Living.
                </h3>
                <p
                  style={{
                    color: '#a8a29e',
                    fontSize: '12px',
                    margin: 0,
                    lineHeight: 1.5,
                  }}
                >
                  Join our exclusive community to unlock early drop access and
                  bespoke interior privileges.
                </p>
              </Box>
            </Box>

            {/* O'ng Taraf: Form Bo'limi */}
            <Stack
              sx={{
                width: { xs: '100%', md: '55%' },
                p: '40px 48px',
                justifyContent: 'center',
                alignItems: 'stretch',
                backgroundColor: '#1c1917',
              }}
            >
              <Box sx={{ mb: 3 }}>
                <h2
                  style={{
                    color: '#f5f5f4',
                    fontSize: '26px',
                    fontWeight: 700,
                    margin: '0 0 6px 0',
                    fontFamily: 'serif',
                  }}
                >
                  Create Account
                </h2>
                <p style={{ color: '#a8a29e', fontSize: '13px', margin: 0 }}>
                  Enter your details to register as a Woody member
                </p>
              </Box>

              <Stack spacing={2.5}>
                <TextField
                  fullWidth
                  id="outlined-basic"
                  label="Username"
                  variant="outlined"
                  onChange={handleUsername}
                  InputLabelProps={{
                    style: { color: '#a8a29e', fontSize: '13px' },
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: '#f5f5f4',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                      '& fieldset': {
                        borderColor: 'rgba(255, 255, 255, 0.15)',
                      },
                      '&:hover fieldset': { borderColor: '#d97706' },
                      '&.Mui-focused fieldset': { borderColor: '#f59e0b' },
                    },
                  }}
                />

                <TextField
                  fullWidth
                  id="outlined-basic"
                  label="Phone Number"
                  variant="outlined"
                  onChange={handleClientPhone}
                  InputLabelProps={{
                    style: { color: '#a8a29e', fontSize: '13px' },
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: '#f5f5f4',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                      '& fieldset': {
                        borderColor: 'rgba(255, 255, 255, 0.15)',
                      },
                      '&:hover fieldset': { borderColor: '#d97706' },
                      '&.Mui-focused fieldset': { borderColor: '#f59e0b' },
                    },
                  }}
                />

                <TextField
                  fullWidth
                  id="outlined-basic"
                  label="Password"
                  type="password"
                  variant="outlined"
                  onChange={handleClientPassword}
                  onKeyDown={handlePasswordKeyDown}
                  InputLabelProps={{
                    style: { color: '#a8a29e', fontSize: '13px' },
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: '#f5f5f4',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                      '& fieldset': {
                        borderColor: 'rgba(255, 255, 255, 0.15)',
                      },
                      '&:hover fieldset': { borderColor: '#d97706' },
                      '&.Mui-focused fieldset': { borderColor: '#f59e0b' },
                    },
                  }}
                />

                <Button
                  fullWidth
                  onClick={handleSignupRequest}
                  sx={{
                    mt: 2,
                    py: 1.5,
                    borderRadius: '12px',
                    backgroundColor: '#d97706',
                    color: '#0c0a09',
                    fontWeight: 700,
                    fontSize: '14px',
                    textTransform: 'none',
                    boxShadow: '0 10px 20px -10px rgba(217, 119, 6, 0.5)',
                    '&:hover': {
                      backgroundColor: '#f59e0b',
                    },
                  }}
                >
                  Complete Registration
                </Button>
              </Stack>
            </Stack>
          </Stack>
        </Fade>
      </Modal>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        className={classes.modal}
        open={loginOpen}
        onClose={handleLoginClose}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
          sx: {
            backdropFilter: 'blur(8px)',
            backgroundColor: 'rgba(0, 0, 0, 0.75)',
          },
        }}
      >
        <Fade in={loginOpen}>
          <Stack
            direction={'row'}
            sx={{
              width: '750px',
              minHeight: '460px',
              backgroundColor: '#1c1917',
              borderRadius: '24px',
              border: '1px solid rgba(180, 83, 9, 0.3)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)',
              overflow: 'hidden',
            }}
          >
            {/* Chap Taraf: Vizual Rasm va Overlay Banner */}
            <Box
              sx={{
                width: '45%',
                position: 'relative',
                backgroundImage: 'url(/img/signup.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: { xs: 'none', md: 'flex' },
                flexDirection: 'column',
                justifyContent: 'space-between',
                p: 4,
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(to top, rgba(28, 25, 23, 0.95), rgba(0,0,0,0.3))',
                },
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  zIndex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <WorkspacePremiumIcon sx={{ color: '#f59e0b', fontSize: 20 }} />
                <span
                  style={{
                    color: '#f59e0b',
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                  }}
                >
                  Woody Inner Circle
                </span>
              </Box>

              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <h3
                  style={{
                    color: '#f5f5f4',
                    fontFamily: 'serif',
                    fontSize: '22px',
                    margin: '0 0 8px 0',
                  }}
                >
                  Welcome Back.
                </h3>
                <p
                  style={{
                    color: '#a8a29e',
                    fontSize: '12px',
                    margin: 0,
                    lineHeight: 1.5,
                  }}
                >
                  Login to continue exploring handcrafted collections and your
                  member privileges.
                </p>
              </Box>
            </Box>

            {/* O'ng Taraf: Form Bo'limi */}
            <Stack
              sx={{
                width: { xs: '100%', md: '55%' },
                p: '40px 48px',
                justifyContent: 'center',
                alignItems: 'stretch',
                backgroundColor: '#1c1917',
              }}
            >
              <Box sx={{ mb: 3 }}>
                <h2
                  style={{
                    color: '#f5f5f4',
                    fontSize: '26px',
                    fontWeight: 700,
                    margin: '0 0 6px 0',
                    fontFamily: 'serif',
                  }}
                >
                  Sign In
                </h2>
                <p style={{ color: '#a8a29e', fontSize: '13px', margin: 0 }}>
                  Enter your credentials to access your account
                </p>
              </Box>

              <Stack spacing={2.5}>
                <TextField
                  fullWidth
                  id="outlined-basic"
                  label="Username"
                  variant="outlined"
                  onChange={handleUsername}
                  InputLabelProps={{
                    style: { color: '#a8a29e', fontSize: '13px' },
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: '#f5f5f4',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                      '& fieldset': {
                        borderColor: 'rgba(255, 255, 255, 0.15)',
                      },
                      '&:hover fieldset': { borderColor: '#d97706' },
                      '&.Mui-focused fieldset': { borderColor: '#f59e0b' },
                    },
                  }}
                />

                <TextField
                  fullWidth
                  id="outlined-basic"
                  label="Password"
                  type="password"
                  variant="outlined"
                  onChange={handleClientPassword}
                  onKeyDown={handlePasswordKeyDown}
                  InputLabelProps={{
                    style: { color: '#a8a29e', fontSize: '13px' },
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: '#f5f5f4',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                      '& fieldset': {
                        borderColor: 'rgba(255, 255, 255, 0.15)',
                      },
                      '&:hover fieldset': { borderColor: '#d97706' },
                      '&.Mui-focused fieldset': { borderColor: '#f59e0b' },
                    },
                  }}
                />

                <Button
                  fullWidth
                  onClick={handleLoginRequest}
                  sx={{
                    mt: 2,
                    py: 1.5,
                    borderRadius: '12px',
                    backgroundColor: '#d97706',
                    color: '#0c0a09',
                    fontWeight: 700,
                    fontSize: '14px',
                    textTransform: 'none',
                    boxShadow: '0 10px 20px -10px rgba(217, 119, 6, 0.5)',
                    '&:hover': {
                      backgroundColor: '#f59e0b',
                    },
                  }}
                >
                  Sign In
                </Button>
              </Stack>
            </Stack>
          </Stack>
        </Fade>
      </Modal>
    </div>
  );
}
