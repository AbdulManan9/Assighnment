import { Box, Typography } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { Europ,italy,uk } from "../assets/assets";

const SectionThree = () => {
  const data = [
    {
      img: italy,
      title: "Rome, Italy",
      price: "$5,42k",
      days: "10 Days Trip",
    },
    {
      img: uk,
      title: "London, UK",
      price: "$4.2k",
      days: "12 Days Trip",
    },
    {
      img: Europ,
      title: "Full Europe",
      price: "$15k",
      days: "28 Days Trip",
    },
  ];

  return (
    <Box sx={{ width: "100%", textAlign: "center", pt: 10 }}>
      <Typography variant="subtitle1" sx={{ color: "gray" }}>
        Top Selling
      </Typography>

      <Typography
        variant="h3"
        fontWeight={700}
        sx={{ mt: 1, mb: 5, color: "#0b1120" }}
      >
        Top Destinations
      </Typography>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 4,
          flexWrap: "wrap",
        }}
      >
        {data.map((item) => (
          <Box
            key={item.title}
            sx={{
              width: 300,
              height: 420,
              backgroundColor: "white",
              borderRadius: "25px",
              overflow: "hidden",
              boxShadow: "0px 30px 60px rgba(0,0,0,0.1)",
              transition: "all 0.3s ease",
              cursor: "pointer",
              "&:hover": { transform: "translateY(-5px)" },
            }}
          >
            <Box sx={{ height: 260 }}>
              <img
                src={item.img}
                alt="destination"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </Box>

            <Box sx={{ padding: 2, textAlign: "left" }}>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography fontWeight={600}>{item.title}</Typography>
                <Typography fontWeight={600}>{item.price}</Typography>
              </Box>

              <Box
                sx={{ display: "flex", gap: 1, alignItems: "center", mt: 1 }}
              >
                <LocationOnIcon fontSize="small" />
                <Typography variant="body2" color="gray">
                  {item.days}
                </Typography>
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default SectionThree

