    import React from 'react';
    import { useTranslation } from 'react-i18next';
    import { Box, Container, Typography, Grid, Paper, Button, Avatar, Stack } from '@mui/material';
    import { Building2, Coins, BarChart3, CreditCard, ArrowUpRight } from 'lucide-react';

    const BusinessFeatures = () => {
    const { t } = useTranslation();

    return (
        <Box sx={{ bgcolor: '#0f0f0f', color: 'white', py: 10 }}>
        <Container maxWidth="lg">
            
          

            <Box>
            <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
                {t('features.our')} <span style={{ color: '#CAFF33' }}>{}{t('features.future')}</span>
            </Typography>
            <Typography sx={{ color: '#9ca3af', mb: 8, maxWidth: '800px' }}>
                {t('features.subtitle')}
            </Typography>

            <Grid container spacing={4}>
               <Grid item xs={12} md={3}>
  <Stack 
    direction={{ xs: 'row', md: 'column' }} 
    spacing={2} 
    sx={{ 
      bgcolor: '#141414', 
      p: { xs: 2, md: 3 }, 
      borderRadius: '12px', 
      border: '1px solid #262626',
      overflowX: { xs: 'auto', md: 'visible' }, 
      whiteSpace: 'nowrap',
      '&::-webkit-scrollbar': { display: 'none' },
      scrollbarWidth: 'none',
    }}
  >
    {['online', 'tools', 'support'].map((tab, i) => (
      <Button 
        key={tab} 
        sx={{ 
          borderRadius: '40px', 
          py: 1.5, 
          px: { xs: 3, md: 2 }, 
          textTransform: 'none',
          minWidth: { xs: 'max-content', md: '100%' }, 
          bgcolor: i === 0 ? '#CAFF33' : 'transparent',
          color: i === 0 ? '#000' : '#fff',
          border: i === 0 ? 'none' : '1px solid #262626',
          '&:hover': { bgcolor: i === 0 ? '#b8eb2a' : '#1a1a1a' }
        }}
      >
        {t(`features.tabs.${tab}`)}
      </Button>
    ))}
  </Stack>
</Grid>

            <Box sx={{ flex: 1 }}>
    <Box
        sx={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '20px', 
        width: '101%',
        }}
    >
        {[1, 2, 3, 4].map((num) => (
        <Paper
            key={num}
            sx={{
            bgcolor: '#141414',
            p: 4,
            borderRadius: '16px',
            border: '1px solid #262626',
            width: {
                xs: '100%', 
                sm: 'calc(50% - 10px)' 
            },
            minHeight: '170px',
            display: 'flex',
            flexDirection: 'column',
            transition: '0.3s',
            '&:hover': { 
                transform: 'scale(1.02)',
                borderColor: '#CAFF33' 
            },
            }}
        >
            <Stack 
            direction="row" 
            justifyContent="space-between" 
            alignItems="center" 
            mb={3}
            >
            <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1.1rem' }}>
                {t(`features.items.${num}.title`)}
            </Typography>
            <ArrowUpRight color="#CAFF33" size={24} />
            </Stack>
            
            <Typography 
            variant="body2" 
            sx={{ 
                color: '#9ca3af', 
                lineHeight: 1.6,
                fontSize: '0.95rem'
            }}
            >
            {t(`features.items.${num}.desc`)}
            </Typography>
        </Paper>
        ))}
    </Box>
    </Box>
            </Grid>
            </Box>

        </Container>
        </Box>
    );
    };

    export default BusinessFeatures;