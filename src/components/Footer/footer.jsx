import React from 'react';
import { Box, Typography, Container, Stack, Link, IconButton, Divider } from '@mui/material';
import { Facebook, Twitter, LinkedIn, Email, Phone, LocationOn } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import img from "../../assets/Logo (3).png";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <Box sx={{ bgcolor: '#1a1a1a', pt: 8,mt:8, pb: 4, color: 'white' }}>
      <Container sx={{maxWidth:"1400px", margin:"0 auto"}}>
        
   
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 1 }}>
          <Box component="img" src={img} sx={{ width:" 130px "}} />
          <Typography variant="h6" sx={{ fontWeight: 'bold', letterSpacing: '1px' }}></Typography>
        </Box>

        <Stack 
          direction="row" 
          spacing={{ xs: 2, md: 4 }} 
          justifyContent="center" 
          flexWrap="wrap" 
          sx={{ mb: 6 }}
        >
          {['home', 'careers', 'about', 'security'].map((item) => (
            <Link key={item} href="#" underline="none" sx={{ color: '#e4e4e4', fontSize: '0.9rem', '&:hover': { color: '#caff33' } }}>
              {t(`footer.nav.${item}`)}
            </Link>
          ))}
        </Stack>

        <Divider sx={{ borderColor: '#262626', mb: 6 }} />

       
        <Stack 
          direction={{ xs: 'column', md: 'row' }} 
          spacing={{ xs: 3, md: 5 }} 
          justifyContent="center" 
          alignItems="center"
          sx={{ mb: 6 }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Email sx={{ color: '#caff33', fontSize: '20px' }} />
            <Typography sx={{ fontSize: '0.9rem' }}>hello@skillbirdge.com</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Phone sx={{ color: '#caff33', fontSize: '20px' }} />
            <Typography sx={{ fontSize: '0.9rem' }}>+91 91813 23 2309</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <LocationOn sx={{ color: '#caff33', fontSize: '20px' }} />
            <Typography sx={{ fontSize: '0.9rem' }}>{t('footer.contact.location')}</Typography>
          </Box>
        </Stack>

        <Box sx={{ 
          bgcolor: '#111', 
          p: 2, 
          borderRadius: { xs: '20px', md: '100px' }, 
          border: '1px solid #262626',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: { xs: 'center', md: 'space-between' }, 
          alignItems: 'center',
          gap: { xs: 3, md: 2 },
          px: 4
        }}>
          <Stack direction="row" spacing={1}>
            {[Facebook, Twitter, LinkedIn].map((Icon, index) => (
              <IconButton key={index} sx={{ bgcolor: '#caff33', color: 'black', '&:hover': { bgcolor: '#d4ff5e' }, p: 1 }}>
                <Icon fontSize="small" />
              </IconButton>
            ))}
          </Stack>

          <Typography sx={{ color: '#b3b3b3', fontSize: '0.85rem', textAlign: 'center' }}>
            {t('footer.rights')}
          </Typography>

          <Stack direction="row" spacing={2} sx={{ color: '#b3b3b3', fontSize: '0.85rem' }}>
            <Link href="#" underline="none" sx={{ color: 'inherit' }}>{t('footer.links.privacy')}</Link>
            <Typography>|</Typography>
            <Link href="#" underline="none" sx={{ color: 'inherit' }}>{t('footer.links.terms')}</Link>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}