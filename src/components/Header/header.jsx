import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AppBar, Toolbar, Box, Button, IconButton, Drawer, 
  List, ListItem, ListItemButton, ListItemText, useMediaQuery, useTheme, Divider, Stack, Typography
} from '@mui/material';
import { Menu, X, Languages, ChevronRight } from 'lucide-react'; 
import img from "../../assets/Logo (3).png";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const navLinks = [
    { name: t('nav.home'), key: 'home' },
    { name: t('nav.careers'), key: 'careers' },
    { name: t('nav.about'), key: 'about' },
    { name: t('nav.security'), key: 'security' }
  ];

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const toggleLang = () => {
    const newLang = i18n.language === 'en' ? 'ru' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <Box sx={{ flexGrow: 1, p: { xs: 1, md: 2 }, maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', backgroundColor: '#0f0f0f' }}>
      <AppBar position="static" sx={{ 
        backgroundColor: '#1a1a1a', 
        borderRadius: '50px', 
        border: '1px solid #262626', 
        boxShadow: 'none', 
        px: { xs: 1, md: 2 } 
      }}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Box 
              component="img" 
              src={img} 
              alt="Logo" 
              sx={{ height: { xs: '30px', md: '40px' }, width: 'auto' }} 
            />
          </Box>

          {/* Desktop Links */}
          {!isMobile && (
            <Box sx={{ display: 'flex', gap: 0.5, backgroundColor: 'transparent' }}>
              {navLinks.map((link) => (
                <Button 
                  key={link.key} 
                  sx={{ 
                    color: 'white', 
                    textTransform: 'none', 
                    borderRadius: '20px', 
                    px: 3,
                    '&:hover': { bgcolor: '#262626' } 
                  }}
                >
                  {link.name}
                </Button>
              ))}
            </Box>
          )}

          {/* Actions (Language & Auth) */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton onClick={toggleLang} sx={{ color: '#CAFF33', border: '1px solid #262626', borderRadius: '12px' }}>
              <Languages size={18} />
              <Typography variant="caption" sx={{ ml: 0.5, fontWeight: 'bold' }}>{i18n.language.toUpperCase()}</Typography>
            </IconButton>

            {isMobile ? (
              <IconButton onClick={handleDrawerToggle} sx={{ color: '#CAFF33', p: 1 }}>
                <Menu size={28} />
              </IconButton>
            ) : (
              <Stack direction="row" spacing={2} alignItems="center">
                <Typography sx={{ color: 'white', cursor: 'pointer', fontSize: '0.9rem' }}>{t('nav.signup') || 'Sign Up'}</Typography>
                <Button variant="contained" sx={{ backgroundColor: '#CAFF33', color: 'black', borderRadius: '30px', fontWeight: 'bold', textTransform: 'none', px: 4 }}>
                  {t('nav.login') || 'Login'}
                </Button>
              </Stack>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="top" 
        open={mobileOpen}
        onClose={handleDrawerToggle}
        PaperProps={{ 
          sx: { 
            width: '100%', 
            height: '100%', 
            backgroundColor: '#0f0f0f', // Ранги торики фон
            color: 'white',
            backgroundImage: 'none'
          } 
        }}
      >
        <Box sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, p: 1 }}>
            <Box component="img" src={img} sx={{ height: '30px' }} />
            <IconButton onClick={handleDrawerToggle} sx={{ color: 'white' }}>
              <X size={30} />
            </IconButton>
          </Box>

          <List sx={{ mb: 4 }}>
            {navLinks.map((link) => (
              <React.Fragment key={link.key}>
                <ListItem disablePadding>
                  <ListItemButton onClick={handleDrawerToggle} sx={{ py: 2 }}>
                    <ListItemText 
                      primary={link.name} 
                      primaryTypographyProps={{ sx: { fontSize: '1.2rem', textAlign: 'center', fontWeight: 400 } }} 
                    />
                  </ListItemButton>
                </ListItem>
                <Divider sx={{ borderColor: '#262626', mx: 4 }} />
              </React.Fragment>
            ))}
          </List>

          <Stack spacing={2} sx={{ px: 4, }}>
             <Button 
              fullWidth 
              sx={{ color: 'white', textTransform: 'none', fontSize: '1.1rem' }}
            >
              Sign Up
            </Button>
            <Button 
              fullWidth 
              variant="contained" 
              sx={{ 
                backgroundColor: '#CAFF33', 
                color: 'black', 
                borderRadius: '30px', 
                py: 1.5, 
                fontWeight: 'bold', 
                textTransform: 'none',
                fontSize: '1.1rem'
              }}
            >
              Login
            </Button>
          </Stack>
        </Box>
      </Drawer>
    </Box>
  );
};

export default Navbar;