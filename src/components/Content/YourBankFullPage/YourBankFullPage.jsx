import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Box, Typography, Button, Container, Paper, 
  Drawer, List, ListItem, ListItemText, IconButton 
} from '@mui/material';
import { 
  X, Briefcase, Download, CircleDollarSign 
} from 'lucide-react';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const YourBankFullPage = () => {
  const { t } = useTranslation();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [productTab, setProductTab] = useState('individuals');

  const products = [
    { title: t('products.checkingTitle'), desc: t('products.checkingDesc'), icon: <Briefcase /> },
    { title: t('products.savingsTitle'), desc: t('products.savingsDesc'), icon: <Download /> },
    { title: t('products.loansTitle'), desc: t('products.loansDesc'), icon: <CircleDollarSign /> },
    { title: t('products.businessLoansTitle'), desc: t('products.businessLoansDesc'), icon: <Briefcase /> },
  ];

  return (
    <Box sx={{ bgcolor: '#0f0f0f',maxWidth:"1400px" , margin:"auto", color: 'white', py: 10 }}>
      <Container  >
        
        <Box sx={{ 
          display: 'flex', 
          flexDirection: { xs: 'column', md: 'row' }, 
          justifyContent: 'space-between', 
          alignItems: { xs: 'flex-start', md: 'flex-end' }, 
          mb: 6, gap: 3 
        }}>
          <Box>
            <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 2 }}>
              {t('products.title')} <span style={{ color: '#CAFF33' }}>{t('products.titleHighlight')}</span>
            </Typography>
            <Typography sx={{ color: '#888', maxWidth: '600px' }}>
              {t('products.description')}
            </Typography>
          </Box>
          
         
          <Box sx={{ bgcolor: '#1a1a1a', p: 0.5, borderRadius: '40px', border: '1px solid #262626', display: 'inline-flex' }}>
            <Button 
              onClick={() => setProductTab('individuals')}
              sx={{ 
                borderRadius: '40px', px: 3, 
                bgcolor: productTab === 'individuals' ? '#CAFF33' : 'transparent', 
                color: productTab === 'individuals' ? 'black' : 'white', 
                textTransform: 'none', fontWeight: 'bold'
              }}
            >
              {t('products.forIndividuals')}
            </Button>
            <Button 
              onClick={() => setProductTab('businesses')}
              sx={{ 
                borderRadius: '40px', px: 3, 
                bgcolor: productTab === 'businesses' ? '#CAFF33' : 'transparent', 
                color: productTab === 'businesses' ? 'black' : 'white', 
                textTransform: 'none', fontWeight: 'bold'
              }}
            >
              {t('products.forBusinesses')}
            </Button>
          </Box>
        </Box>

        <Box sx={{ 
          "& .swiper-pagination-bullet": { bgcolor: "#888" },
          "& .swiper-pagination-bullet-active": { bgcolor: "#CAFF33" },
          pb: 6
        }}>
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {products.map((prod, i) => (
              <SwiperSlide key={i}>
                <Paper sx={{ 
                  bgcolor: 'transparent', color: 'white', textAlign: 'center', 
                  p: 4, height: '380px', mt:1,display: 'flex', flexDirection: 'column',
                  justifyContent: 'center', border: '1px solid #262626', 
                  borderRadius: '15px', transition: '0.3s',
                  '&:hover': { borderColor: '#CAFF33', transform: 'translateY(-5px)' } 
                }}>
                  <Box sx={{ 
                    bgcolor: '#1a1a1a', width: 60, height: 60, borderRadius: '50%', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center', 
                    mx: 'auto', mb: 3, color: '#CAFF33', border: '1px solid #262626' 
                  }}>
                    {prod.icon}
                  </Box>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>{prod.title}</Typography>
                  <Typography variant="body2" sx={{ color: '#888', lineHeight: 1.6 }}>
                    {prod.desc}
                  </Typography>
                </Paper>
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>
      </Container>
    </Box>
  );
};

export default YourBankFullPage;