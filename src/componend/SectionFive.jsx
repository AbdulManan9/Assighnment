import { Grid, Typography, Box, TextField,Button } from '@mui/material'
import React from 'react'
import { Section5_1, Section5_2, Section5_3, Section5_4, Section5_5 } from '../assets/assets'
const SectionFive = () => {
    return (
        <Box sx={{my:'20px'}}>
            <Grid sx={{ display: 'flex', justifyContent: 'center',}}>
                <Grid sx={{ width: '80%', display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
                    <img style={{ width: '130px', height: '25px' }} src={Section5_1} />
                    <img style={{ width: '130px', height: '100px' }} src={Section5_2} />
                    <img style={{ width: '130px', height: '97px' }} src={Section5_3} />
                    <img style={{ width: '130px', height: '25px' }} src={Section5_4} />
                    <img style={{ width: '130px', height: '95px' }} src={Section5_5} />
                </Grid>
            </Grid>
            <Grid sx={{display:'flex',justifyContent:'center',my:'20px'}}>
                <Grid sx={{ width: '80%',backgroundColor:'#DFD7F9',display:'flex',flexDirection:'column',alignItems:'center',py:'50px',borderTopLeftRadius:'100px'}}>
                    <Grid sx={{width:'70%',textAlign:'center'}}>
                        <Typography sx={{color:'#5E6282',fontWeight:'600',fontSize:'25px'}}>
                        Subscribe to get information, latest news and other
                        interesting offers about Jadoo
                    </Typography>
                    </Grid>
                    <Grid sx={{pt:'50px',display:'flex',justifyContent:'center',alignItems:'center',gap:'20px'}}>
                        <TextField placeholder='Your Email' sx={{backgroundColor:'white',width:'300px'}}>
                            Your Email
                        </TextField>
                        <Button sx={{backgroundColor:'#FF7D68',color:'white'}}> Subscribe</Button>
                    </Grid>
                </Grid>
            </Grid>
        </Box>
    )
}

export default SectionFive
