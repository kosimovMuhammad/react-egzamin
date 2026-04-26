import React from 'react';
import { Box, Typography, Button, Container, useMediaQuery } from '@mui/material';
import { useTranslation } from 'react-i18next';

export default function FinancialJourneyCTA() {
  const { t } = useTranslation();
  const isMobile = useMediaQuery('(max-width:600px)');

  return (
    <Container sx={{ bgcolor:'#0f0f0f',mt: 10, mb: 10 ,maxWidth: '1500px', margin: '0 auto'}}>
      <Box
        sx={{
          position: 'relative',
          borderRadius: '20px',
          p: { xs: 4, md: 8 },
          border: '1px solid #262626',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 4,
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle at top left, rgba(202, 255, 51, 0.08), transparent 70%)',
            pointerEvents: 'none',
          }
        }}
      >
        <Box sx={{ flex: 1, textAlign: { xs: 'center', md: 'left' } }}>
          <Typography 
            variant={isMobile ? "h5" : "h3"} 
            sx={{ 
              fontWeight: '600', 
              color: 'white', 
              mb: 2,
              lineHeight: 1.2
            }}
          >
            {t('cta.title_part1')} <br />
            <span style={{ color: '#caff33' }}>{t('cta.title_highlight')}</span>
          </Typography>
          
          <Typography 
            variant="body1" 
            sx={{ 
              color: '#b3b3b3', 
              maxWidth: '700px',
              fontSize: '1.05rem'
            }}
          >
            {t('cta.description')}
          </Typography>
        </Box>

        <Button
          variant="contained"
          sx={{
            bgcolor: '#caff33',
            color: 'black',
            px: 5,
            py: 2,
            borderRadius: '50px',
            fontWeight: 'bold',
            fontSize: '1rem',
            textTransform: 'none',
            whiteSpace: 'nowrap',
            boxShadow: 'none',
            '&:hover': {
              bgcolor: '#d4ff5e',
              boxShadow: '0px 0px 20px rgba(202, 255, 51, 0.3)',
            },
          }}
        >
          {/* Тарҷумаи тугма */}
          {t('cta.button')}
        </Button>
      </Box>
    </Container>
  );
}