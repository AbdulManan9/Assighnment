import React from "react";
import { Logo } from "../assets/assets";
import {Typography,Box,Grid,Button} from '@mui/material';


const Navbar = () => {
  return (
    <>
    <Box sx={{display:'flex'}}>
        <Grid sx={{width:'30%',display:'flex',justifyContent:'center',alignItems:'center'}}>
        <img style={{width:'78px',height:'27px'}} src={Logo} alt="logo" />
         </Grid>

         <Grid sx={{display:'flex',justifyContent:'space-around',alignItems:'center',width:'40%'}}>
            <Typography>Desitnations</Typography>
            <Typography>Hotls</Typography>
            <Typography>Flights</Typography>
            <Typography>Bookings</Typography>
         </Grid>

         <Grid sx={{display:'flex',justifyContent:'space-around',alignItems:'center',width:'30%'}}>
             <Typography>Login</Typography>
             <Button sx={{color:'black',border:'1px solid black',borderRadius:'4px'}}> Sighn Up</Button>
         </Grid>
    </Box>
    </>
      
  );
};

export default Navbar;
