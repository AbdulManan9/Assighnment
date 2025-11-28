// import React from 'react'

// const SectionFour = () => {
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default 


import { Box, Typography, Card, CardContent, LinearProgress } from "@mui/material";
import { 
  LocationOn, 
  Payment, 
  FlightTakeoff,
  People 
} from "@mui/icons-material";

const SectionFour = () => {
  const steps = [
    {
      icon: <LocationOn sx={{ fontSize: 40, color: "#FF7B29" }} />,
      title: "Choose Destination",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Uma, tortor tempus."
    },
    {
      icon: <Payment sx={{ fontSize: 40, color: "#FF7B29" }} />,
      title: "Make Payment",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Uma, tortor tempus."
    },
    {
      icon: <FlightTakeoff sx={{ fontSize: 40, color: "#FF7B29" }} />,
      title: "Reach Airport on Selected Date",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Uma, tortor tempus."
    }
  ];

  return (
    <Box sx={{ 
      width: "78%", 
      maxWidth: 1200, 
      margin: "0 auto", 
      py: 8,
      px: 2 
    }}>
      {/* Main Container */}
      <Box sx={{ 
        display: "flex", 
        flexDirection: { xs: "column", md: "row" },
        gap: 6,
        alignItems: "flex-start"
      }}>
        
        {/* Left Section - Steps */}
        <Box sx={{ flex: 1 }}>
          <Typography 
            variant="subtitle1" 
            sx={{ 
              color: "#FF7B29",
              fontWeight: 600,
              mb: 1
            }}
          >
            Easy and Fast
          </Typography>
          
          <Typography 
            variant="h3" 
            sx={{ 
              fontWeight: 700,
              color: "#0b1120",
              mb: 2,
              fontFamily:'serif'
            }}
          >
            Book Your Next Trip In 3 Easy Steps
          </Typography>

          {/* Steps */}
          <Box sx={{ mt: 4 }}>
            {steps.map((step, index) => (
              <Box 
                key={index}
                sx={{ 
                  display: "flex",
                  gap: 3,
                  mb: 4
                }}
              >
                {/* Step Number */}
                <Box sx={{ 
                  width: 50,
                  height: 50,
                  borderRadius: "50%",
                  backgroundColor: "#FFF5E9",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0
                }}>
                  {step.icon}
                </Box>

                {/* Step Content */}
                <Box>
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      fontWeight: 600,
                      color: "#0b1120",
                      mb: 1
                    }}
                  >
                    {step.title}
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: "gray",
                      lineHeight: 1.6
                    }}
                  >
                    {step.description}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Right Section - Trip Card */}
        <Box sx={{ flex: 1 }}>
          <Card sx={{ 
            borderRadius: "25px",
            boxShadow: "0px 20px 50px rgba(0,0,0,0.1)",
            overflow: "hidden",
            maxWidth: 400
          }}>
            {/* Card Image - Replace with your actual image */}
            <Box sx={{ 
              height: 200,
              backgroundColor: "#f0f0f0",
              backgroundImage: "linear-gradient(45deg, #667eea 0%, #764ba2 100%)",
              position: "relative"
            }}>
              {/* You would replace this with an actual image */}
              <Box sx={{
                position: "absolute",
                top: 16,
                right: 16,
                backgroundColor: "white",
                borderRadius: "20px",
                px: 2,
                py: 1
              }}>
                <Typography variant="body2" fontWeight={600}>
                  Ongoing
                </Typography>
              </Box>
            </Box>

            <CardContent sx={{ p: 3 }}>
              {/* Trip Title */}
              <Typography 
                variant="h5" 
                sx={{ 
                  fontWeight: 700,
                  color: "#0b1120",
                  mb: 1
                }}
              >
                Trip To Greece
              </Typography>
              
              <Typography 
                variant="body2" 
                sx={{ 
                  color: "gray",
                  mb: 3
                }}
              >
                14–29 June | by Robbin jc
              </Typography>

              {/* Progress Section */}
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                  <Typography variant="body2" color="gray">
                    Trip to come
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    40% completed
                  </Typography>
                </Box>
                
                <LinearProgress 
                  variant="determinate" 
                  value={40}
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: "#f0f0f0",
                    "& .MuiLinearProgress-bar": {
                      backgroundColor: "#FF7B29",
                      borderRadius: 4
                    }
                  }}
                />
              </Box>

              {/* People Going */}
              <Box sx={{ 
                display: "flex", 
                alignItems: "center",
                gap: 2
              }}>
                {/* People Avatars */}
                <Box sx={{ display: "flex" }}>
                  {[1, 2, 3, 4].map((item) => (
                    <Box
                      key={item}
                      sx={{
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        backgroundColor: "#f0f0f0",
                        marginLeft: item > 1 ? -1 : 0,
                        border: "2px solid white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "12px",
                        fontWeight: 600,
                        color: "#666"
                      }}
                    >
                      {item}
                    </Box>
                  ))}
                </Box>
                
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <People sx={{ fontSize: 20, color: "gray" }} />
                  <Typography variant="body2" color="gray">
                    24 people going
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
};

export default SectionFour;