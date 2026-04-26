import React from 'react';
import { Box, Typography, Container, Button, Stack, useMediaQuery } from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { useTranslation } from 'react-i18next';

import 'swiper/css';
import 'swiper/css/navigation';

export default function Testimonials() {
  const { t } = useTranslation();
  const isMobile = useMediaQuery('(max-width:600px)');
  const isTablet = useMediaQuery('(max-width:1424px)');

  const testimonialsItems = t('testimonials.items', { returnObjects: true });

  return (
    <Box sx={{ bgcolor: '#0f0f0f', py: { xs: 2,  md: 2 },color: 'white',mb:{xs:4,md:0} }}>
      <Container sx={{maxWidth: '1400px', margin: '0 auto',}}>
        
        <Stack 
          direction={{ xs: 'column', md: 'row' }} 
          justifyContent="space-between" 
          alignItems={{ xs: 'center', md: 'flex-end' }}
          spacing={3}
          sx={{ mb: 10, textAlign: { xs: 'center', md: 'left' } }}
        >
          <Box sx={{ maxWidth: '800px' }}>
            <Typography variant={isMobile ? "h4" : "h2"} sx={{ fontWeight: '600', mb: 2, letterSpacing: '-1px' }}>
              {t('testimonials.title').split(' ')[0]} <span style={{ color: '#caff33' }}>{t('testimonials.title').split(' ')[1]}</span>
            </Typography>
            <Typography variant="body1" sx={{ color: '#b3b3b3', fontSize: '1.1rem', opacity: 0.8 }}>
              {t('testimonials.description')}
            </Typography>
          </Box>

          <Box sx={{ bgcolor: '#262626', p: 0.7, borderRadius: '50px', height: '90px', display: 'inline-flex', border: '1px solid #333' }}>
            <Button sx={{ borderRadius: '50px', bgcolor: '#caff33', color: 'black', px: 4, fontWeight: 'bold', '&:hover': { bgcolor: '#d4ff5e' } }}>
              {t('testimonials.tabs.individuals')}
            </Button>
            <Button sx={{ borderRadius: '50px', color: 'white', px: 4, fontWeight: '500' }}>
              {t('testimonials.tabs.businesses')}
            </Button>
          </Box>
        </Stack>

     <Box sx={{ 
  position: 'relative',
  px: { md: 8 }, 
  '& .swiper': {
    width: '100%',
    overflow: 'hidden !important', 
    paddingBottom: '50px', 
  },
  '.swiper-button-next, .swiper-button-prev': {
    color: '#caff33',
    width: '50px',
    height: '50px',
    bgcolor: '#1a1a1a',
    borderRadius: '50%',
    border: '1px solid #333',
    '&::after': { fontSize: '20px' },
    display: { xs: 'none', md: 'flex' } 
  },
  '.swiper-button-prev': { left: 0 },
  '.swiper-button-next': { right: 0 },
}}>
  <Swiper
    modules={[Navigation]}
    navigation
    loop={true}
    loopFillGroupWithBlank={true} 
    centeredSlides={false}
    spaceBetween={30}
    breakpoints={{
      320: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1200: { slidesPerView: 3 }
    }}
  >
    {Array.isArray(testimonialsItems) && testimonialsItems.map((item, index) => (
      <SwiperSlide key={index}>
        <Box sx={{ 
          textAlign: 'center', 
          p: 4,
          bgcolor: '#1a1a1a',
          borderRadius: '20px',
          border: '1px solid #262626',
          minHeight: '300px',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <Typography sx={{ color: '#caff33', fontSize: '60px', fontFamily: 'serif' }}>
            "
          </Typography>
          <Typography sx={{ color: '#e4e4e4', flexGrow: 1, mb: 2 }}>
            {item.text}
          </Typography>
          <Typography sx={{ color: '#caff33', fontWeight: 'bold' }}>
            {item.author}
          </Typography>
        </Box>
      </SwiperSlide>
    ))}
  </Swiper>
</Box>
      </Container>
    </Box>
  );
}