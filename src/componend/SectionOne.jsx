import { Grid, Box, Typography, Button } from '@mui/material'
import React from 'react'
import { Travaler } from '../assets/assets.js'
import PlayArrowIcon from '@mui/icons-material/PlayArrow';

const SectionOne = () => {
    return (
        <Box sx={{ display: 'flex', py: '20px', justifyContent: 'center', alignItems: 'center' }}>
            <Grid sx={{ width: '40%',paddingLeft:'20px'}}>
                <Typography sx={{ color: '#DF6591', fontWeight: '600' }}>Best Destinations around the world</Typography>
                <Typography variant='h2' sx={{ fontFamily: 'serif', color: '#181E4B', fontWeight: '700' }}>Travel, enjoy
                    and live a new
                    and full life</Typography>
                <Typography sx={{ color: '#5E6282' }}>
                    Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the.
                </Typography>
                <Grid sx={{ display: 'flex', my: '7px', gap: '20px'}}>
                    <Grid>
                        <Button sx={{ backgroundColor: '#F1A501', color: 'white' }}>
                            Find Out More
                        </Button>
                    </Grid>
                    <Grid sx={{display:'flex',alignItems:'center',gap:'10px'}}>
                        <Button sx={{
                            backgroundColor: '#DF6591',
                            borderRadius: '50%',
                            width: '50px',
                            height: '50px',
                            minWidth: '0',   // prevents default button width
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <PlayArrowIcon sx={{color:'white'}}/>
                        </Button>
                        <Typography sx={{color:'#686D77'}}>
                            Play Demo
                        </Typography>
                    </Grid>
                </Grid>
            </Grid>
            <Grid sx={{ width: '40%' }}>
                <img style={{ width: '100%' }} src={Travaler} />
            </Grid>

        </Box>
    )
}

export default SectionOne
