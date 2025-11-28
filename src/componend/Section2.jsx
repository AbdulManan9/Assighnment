import { Typography, Box, Grid } from '@mui/material'
import React from 'react'
import { Group1, Group2, Group3, Group4 } from '../assets/assets'

const Section2 = () => {
    return (
        <Box sx={{ py: '30px' }}>
            <Grid sx={{ textAlign: 'center' }}>
                <Typography sx={{ color: '#5E6282', fontWeight: '600' }}>
                    CATEGORY
                </Typography>

            </Grid>
            <Grid sx={{ textAlign: 'center' }}>
                <Typography variant='h3' sx={{ fontFamily: 'serif' }}>
                    We Offer Best Services
                </Typography>
            </Grid>

            <Box sx={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', px: '140px', gap: '20px' }}>
                <Grid sx={{
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center', 
                    py:'30px',
                    borderRadius:'20px',
                    px:'10px',
                    "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow: "0px 30px 50px rgba(0, 0, 0, 0.12)"
                    }
                }}>
                    <img src={Group1} />
                    <Typography sx={{ fontWeight: '600' }}>
                        Calculated Weather
                    </Typography>
                    <Typography>
                        Built Wicket longer admire do barton vanity itself do in it.
                    </Typography>
                </Grid>
                <Grid sx={{
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center', 
                    py:'30px',
                    borderRadius:'20px',
                    px:'10px',
                    "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow: "0px 30px 50px rgba(0, 0, 0, 0.12)"
                    }
                }}>
                    <img src={Group2} />
                    <Typography sx={{ fontWeight: '600' }}>
                        Best Flights
                    </Typography>
                    <Typography>
                        Engrossed listening. Park gate sell they west hard for the.
                    </Typography>
                </Grid>
                <Grid sx={{
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center', 
                    py:'30px',
                    borderRadius:'20px',
                    px:'10px',
                    "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow: "0px 30px 50px rgba(0, 0, 0, 0.12)"
                    }
                }}>
                    <img src={Group3} />
                    <Typography sx={{ fontWeight: '600' }}>
                        Local Events
                    </Typography>
                    <Typography>
                        Barton vanity itself do in it. Preferd to men it engrossed listening.
                    </Typography>
                </Grid>
                <Grid sx={{
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center', 
                    py:'30px',
                    borderRadius:'20px',
                    px:'10px',
                    "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow: "0px 30px 50px rgba(0, 0, 0, 0.12)"
                    }
                }}>
                    <img src={Group4} />
                    <Typography sx={{ fontWeight: '600' }}>
                        Customization
                    </Typography>
                    <Typography>
                        We deliver outsourced
                        aviation services for
                        military customers
                    </Typography>
                </Grid>
            </Box>
        </Box>
    )
}

export default Section2
