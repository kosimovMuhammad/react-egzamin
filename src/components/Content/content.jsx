import React from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Typography, Button, Container, Grid, Paper, Stack, Chip, Avatar } from '@mui/material';
import { Check } from 'lucide-react';

import AddIcon from '@mui/icons-material/Add';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import EuroIcon from '@mui/icons-material/Euro';
import CurrencyBitcoinIcon from '@mui/icons-material/CurrencyBitcoin';

import YourBankFullPage from './YourBankFullPage/YourBankFullPage';
import UseCasesSection from './Use Cases/UseCases';
import UseCasesSection2 from './Use Cases/UseCasesSection';
import BusinessFeatures from './Our Features/OurFeatures';
import FaqSection from './Frequently/Frequently';
import Testimonials from './Testimonials/Testimonials';
import FinancialJourneyCTA from './FinancialJourneyCTA/FinancialJourneyCTA';
import TodoList from '../TodoList/TodoList';

import img from "../../assets/Image (18).png";
import img1 from "../../assets/Image (19).png";


const HeroSection = () => {
    const { t } = useTranslation();

    return (
        <>
            <Box sx={{
                bgcolor: '#0f0f0f',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                position: 'relative',
                overflow: 'hidden',
                color: 'white'
            }}>
                <Box sx={{
                    position: 'absolute',
                    top: 0, left: 0, width: '100%', height: '100%',
                    backgroundImage: 'radial-gradient(#CAFF33 0.6px, transparent 0.6px)',
                    backgroundSize: '30px 30px',
                    opacity: 0.15,
                    zIndex: 0
                }} />

                <Container sx={{ zIndex: 1 }}>
                    <Grid container spacing={4} sx={{ gap: "60px" }} alignItems="center">

                        <Grid item xs={12} md={6} sx={{ width: "650px" }}>
                            <Stack spacing={3}>
                                <Chip
                                    icon={<Check size={16} color="#CAFF33" />}
                                    label={t('hero.badge')}
                                    sx={{
                                        bgcolor: '#262626', color: 'white', py: 3, px: 1,
                                        borderRadius: '50px', border: '1px solid #333', width: 'fit-content'
                                    }}
                                />
                                <Typography variant="h1" sx={{ fontWeight: 600, width: "100%", fontSize: { xs: '2.5rem', md: '3.4rem' }, lineHeight: 1.2 }}>
                                    {t('hero.title1')} <br />
                                    {t('hero.title2')} <span style={{ color: '#CAFF33' }}>{t('hero.titleHighlight')}</span>
                                </Typography>
                                <Typography sx={{ color: '#b3b3b3', fontSize: '1.1rem', maxWidth: '520px' }}>
                                    {t('hero.description')}
                                </Typography>
                                <Button variant="contained" sx={{
                                    bgcolor: '#CAFF33', color: 'black', borderRadius: '40px',
                                    px: 5, py: 2, fontWeight: 'bold', textTransform: 'none',
                                    '&:hover': { bgcolor: '#b8e62e' }, width: 'fit-content'
                                }}>
                                    {t('hero.btnOpenAccount')}
                                </Button>
                            </Stack>
                        </Grid>

                        <Grid item xs={12} md={5}>
                            <Box sx={{
                                bgcolor: '#1A1A1A',
                                p: 4,
                                borderRadius: '20px',
                                width: '380px',
                                color: 'white',
                                
                                position: 'relative',
                                border: '1px solid #262626'
                            }}>

                                <Box sx={{
                                    position: 'absolute',
                                    top: '-20px',
                                    left: '-40px',
                                    bgcolor: '#262626',
                                    p: '10px 20px',
                                    borderRadius: '12px',
                                    border: '1px solid #333',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 2,
                                    zIndex: 30
                                }}>
                                    <Avatar sx={{ bgcolor: '#CAFF33', color: 'black', width: 35, height: 35 }}>
                                        <AddIcon />
                                    </Avatar>
                                    <Box>
                                        <Typography sx={{ fontWeight: 'bold', fontSize: '16px' }}>+ $5000,00</Typography>
                                        <Typography sx={{ color: '#999', fontSize: '12px' }}>{t('transactions.monthly_income')}</Typography>
                                    </Box>
                                </Box>

                                <Typography sx={{ mt: 4, mb: 2, fontWeight: 'medium' }}>{t('transactions.title')}</Typography>

                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'center' }}>
                                    <Paper sx={{
                                        bgcolor: '#262626', py: '12px', px: '20px', borderRadius: '12px',
                                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                        border: '1px solid #333', width: '360px', position: 'relative', zIndex: 20
                                    }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                            <Avatar sx={{ bgcolor: '#CAFF33', color: 'black' }}><SwapHorizIcon /></Avatar>
                                            <Box>
                                                <Typography sx={{ color: '#999', fontSize: '12px' }}>{t('transactions.type')}   </Typography>
                                                <Typography sx={{ color: 'white', fontWeight: 'bold' }}>{t('transactions.monthly_income')}</Typography>
                                            </Box>
                                        </Box>
                                        <Typography sx={{ color: 'white', fontWeight: 'bold' }}>-$68.00</Typography>
                                    </Paper>

                                    <Paper sx={{
                                        bgcolor: '#262626', py: '12px', px: '20px', borderRadius: '12px',
                                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                        opacity: 0.6, border: '1px solid #333', width: '340px', mt: '-30px', position: 'relative', zIndex: 10
                                    }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                            <Avatar sx={{ bgcolor: '#CAFF33', color: 'black' }}><SwapHorizIcon /></Avatar>
                                            <Box>
                                                <Typography sx={{ color: '#999', fontSize: '12px' }}>{t('transactions.type')}</Typography>
                                                <Typography sx={{ color: 'white', fontWeight: 'bold' }}>{t('transactions.monthly_income')}</Typography>
                                            </Box>
                                        </Box>
                                        <Typography sx={{ color: 'white', fontWeight: 'bold' }}>-$68.00</Typography>
                                    </Paper>

                                    <Paper sx={{
                                        bgcolor: '#262626', py: '12px', px: '20px', borderRadius: '12px',
                                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                        opacity: 0.3, border: '1px solid #333', width: '320px', mt: '-30px', position: 'relative', zIndex: 0
                                    }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                            <Avatar sx={{ bgcolor: '#CAFF33', color: 'black' }}><SwapHorizIcon /></Avatar>
                                            <Box>
                                                <Typography sx={{ color: '#999', fontSize: '12px' }}>{t('transactions.type')}</Typography>
                                                <Typography sx={{ color: 'white', fontWeight: 'bold' }}>{t('transactions.monthly_income')}</Typography>
                                            </Box>
                                        </Box>
                                        <Typography sx={{ color: 'white', fontWeight: 'bold' }}>-$68.00</Typography>
                                    </Paper>
                                </Box>

                                <Typography sx={{ mt: 4, mb: 2, fontWeight: 'medium' }}>{t('transactions.exchange_title')}</Typography>
                                <Box sx={{ bgcolor: '#262626', borderRadius: '12px', border: '1px solid #333', overflow: 'hidden' }}>
                                    <Box sx={{ display: 'flex' }}>
                                        <Box sx={{ flex: 1, p: 2, borderRight: '1px solid #333' }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                                <Avatar src={img} sx={{ width: 24, height: 24 }} />
                                                <Typography sx={{ fontWeight: 'bold' }}>INR</Typography>
                                            </Box>
                                            <Typography sx={{ color: '#999', fontSize: '12px', mb: 2 }}>{t('transactions.currency_inr')}</Typography>
                                            <Typography sx={{ fontSize: '18px', fontWeight: 'bold' }}>5,0000</Typography>
                                        </Box>
                                        <Box sx={{ flex: 1, p: 2 }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                                <Avatar src={img1} sx={{ width: 24, height: 24 }} />
                                                <Typography sx={{ fontWeight: 'bold' }}>USD</Typography>
                                            </Box>
                                            <Typography sx={{ color: '#999', fontSize: '12px', mb: 2 }}>{t('transactions.currency_usd')}</Typography>
                                            <Typography sx={{ fontSize: '18px', fontWeight: 'bold' }}>12.00</Typography>
                                        </Box>
                                    </Box>
                                </Box>

                                <Button fullWidth sx={{
                                    mt: 3, bgcolor: '#2b2b23', color: '#CAFF33', textTransform: 'none',
                                    borderRadius: '30px', py: 1.5, border: '1px solid #333',
                                    '&:hover': { bgcolor: '#35352a' }
                                }}>
                                   {t('transactions.button_exchange')}
                                </Button>
                            </Box>

                            <Box sx={{
                                display: 'inline-flex', alignItems: 'center', bgcolor: '#22251B',
                                p: '10px 15px', borderRadius: '100px', gap: '20px', border: '1px solid #262626', mt: 2
                            }}>
                                <Typography sx={{ color: 'white', fontWeight: '500', fontSize: '16px' }}>{t('transactions.supported_currency')}</Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: '#111111', p: '6px', borderRadius: '80px', gap: 1, border: '1px solid #262626' }}>
                                    <Avatar sx={{ bgcolor: '#262626', width: 30, height: 30, color: '#CAFF33' }}><AttachMoneyIcon sx={{ fontSize: 18 }} /></Avatar>
                                    <Avatar sx={{ bgcolor: '#262626', width: 30, height: 30, color: '#CAFF33' }}><EuroIcon sx={{ fontSize: 18 }} /></Avatar>
                                    <Avatar sx={{ bgcolor: '#262626', width: 30, height: 30, color: '#CAFF33' }}><CurrencyBitcoinIcon sx={{ fontSize: 18 }} /></Avatar>
                                    <Avatar sx={{ bgcolor: '#262626', width: 30, height: 30, color: '#CAFF33' }}>
                                        <Typography sx={{ fontWeight: 'bold', fontSize: '16px' }}>Ξ</Typography>
                                    </Avatar>
                                </Box>
                            </Box>
                        </Grid>

                    </Grid>
                </Container>
            </Box>
            <YourBankFullPage />
            <UseCasesSection/>
            <UseCasesSection2/>
            <BusinessFeatures/>
            <FaqSection/>
             <TodoList/>
         
            
            <Testimonials/>
            <FinancialJourneyCTA/>
        </>
    );
};

export default HeroSection;