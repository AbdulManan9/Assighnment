import { Box, Grid, Typography } from '@mui/material'
import React from 'react'
import FacebookOutlinedIcon from '@mui/icons-material/FacebookOutlined';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import AppleIcon from '@mui/icons-material/Apple';

const Footer = () => {
    return (
        <>
        <Box sx={{ display: 'flex', justifyContent: 'center',my:'70px'}}>
            <Grid sx={{ width: '80%',display:'flex',justifyContent:'space-around'}}>
                <Grid sx={{width:'207px',display:'flex',flexDirection:'column',gap:'10px'}}>
                    <Typography variant='h4'>
                        Jadoo.
                    </Typography>
                    <Typography sx={{fontSize:'12px'}}>
                        Book your trip in minute, get full
                        Control for much longer.

                    </Typography>
                </Grid>
                <Grid sx={{width:'108px',display:'flex',flexDirection:'column',gap:'10px'}}>
                    <Grid sx={{mb:'20px'}}>
                        <Typography sx={{fontWeight:'600'}}>
                            Company
                        </Typography>
                    </Grid>
                    <Typography>About</Typography>
                    <Typography>Careers</Typography>
                    <Typography>Mobile</Typography>
                </Grid>
                <Grid sx={{width:'108px',display:'flex',flexDirection:'column',gap:'10px'}}>
                    <Grid sx={{mb:'20px'}}>
                        <Typography sx={{fontWeight:'600'}}>
                            Contact
                        </Typography>
                    </Grid>
                    <Typography>Help/FAQ</Typography>
                    <Typography>Press</Typography>
                    <Typography>Affilates</Typography>
                </Grid>
                <Grid sx={{width:'108px',display:'flex',flexDirection:'column',gap:'10px'}}>
                    <Grid sx={{mb:'10px'}}>
                        <Typography sx={{fontWeight:'600'}}>
                            More
                        </Typography>
                    </Grid>
                    <Typography>AirLine Fees</Typography>
                    <Typography>Airline</Typography>
                    <Typography>Low fair tips</Typography>
                </Grid>
                <Grid sx={{width:'207px'}}>
                    <Grid sx={{mb:'20px',display:'flex',gap:'15px'}}>
                        <Grid sx={{backgroundColor:'white',padding:'2px',borderRadius:'55%',padding:'7px',boxShadow:'0px 4px 10px rgba(0,0,0,0.3)'}}><FacebookOutlinedIcon/></Grid>
                        <Grid sx={{backgroundColor:'#FF946D',padding:'2px',borderRadius:'55%',padding:'7px'}}><InstagramIcon sx={{color:'white'}}/></Grid>
                        <Grid sx={{backgroundColor:'white',padding:'2px',borderRadius:'55%',padding:'7px',boxShadow:'0px 4px 10px rgba(0,0,0,0.3)'}}><TwitterIcon /></Grid>
                    </Grid>
                    <Typography sx={{color:'#5E6282',fontSize:'20px'}}>Discover our app</Typography>
                    <Grid sx={{display:'flex',gap:'10px',mt:'20px'}}>
                        <Grid sx={{display:'flex',backgroundColor:'black',justifyContent:'start',alignItems:'center',width:'105px',padding:'3px',borderRadius:'22px'}}>
                            <Grid><PlayArrowIcon sx={{color:'white'}}/></Grid>
                            <Grid>
                                <Typography sx={{color:'white',fontSize:'9px',fontWeight:'600'}}>GET IT ON</Typography>
                                <Typography sx={{color:'white',fontSize:'9px',fontStyle:'inherit'}}>GOOGLE PLAY</Typography>
                            </Grid>
                        </Grid>
                        <Grid sx={{display:'flex',backgroundColor:'black',justifyContent:'start',alignItems:'center',width:'105px',padding:'2px',borderRadius:'22px'}}>
                            <Grid><AppleIcon sx={{color:'white'}}/></Grid>
                            <Grid>
                                <Typography sx={{color:'white',fontSize:'9px',fontWeight:'600'}}>GET IT ON</Typography>
                                <Typography sx={{color:'white',fontSize:'9px',fontStyle:'inherit'}}>GOOGLE PLAY</Typography>
                            </Grid>
                        </Grid>
                    </Grid>
                
                </Grid>
            </Grid>
            
        </Box>
        <Grid sx={{textAlign:'center',my:'20px'}}>
                <Typography sx={{color:'#5E6282'}}>
                    All rights reserved@jadoo.co
                </Typography>
            </Grid>
        </>
    )
}

export default Footer
