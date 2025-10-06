"use client"
import { Box, Typography, Grid } from "@mui/material";

const About = () => {
  return (
    <Grid sx={{ height: "100vh", padding: "40px", backgroundColor: "#fafafa" }}>
      <Box sx={{ maxWidth: "900px", margin: "0 auto" }}>
        <Typography 
          variant="h3" 
          sx={{ fontWeight: "bold", textAlign: "center", marginBottom: "20px" }}
        >
          About Us
        </Typography>

        <Typography 
          variant="h6" 
          sx={{ fontWeight: "bold", marginTop: "20px" }}
        >
          Our Story
        </Typography>
        <Typography variant="body1" sx={{ marginTop: "10px", lineHeight: "1.8" }}>
          Our brand was born from a simple idea: to create clothing that blends style,
          comfort, and individuality. We believe that fashion is not just about what you wear,
          but about how you express yourself. Every piece in our collection is designed
          to empower people to feel confident, unique, and authentic.
        </Typography>

        
        <Typography 
          variant="h6" 
          sx={{ fontWeight: "bold", marginTop: "30px" }}
        >
          Our Vision
        </Typography>
        <Typography variant="body1" sx={{ marginTop: "10px", lineHeight: "1.8" }}>
          We aim to redefine everyday fashion by creating timeless styles that go beyond trends.
          Our vision is to build a community where people can connect through creativity,
          individuality, and sustainable fashion choices.
        </Typography>

        
        <Typography 
          variant="h6" 
          sx={{ fontWeight: "bold", marginTop: "30px" }}
        >
          Our Mission
        </Typography>
        <Typography variant="body1" sx={{ marginTop: "10px", lineHeight: "1.8" }}>
          Our mission is to deliver high-quality, affordable clothing while focusing on 
          sustainability and ethical practices. Every product is crafted with attention 
          to detail, ensuring comfort and durability without compromising on style.
        </Typography>

        
        <Typography 
          variant="h6" 
          sx={{ fontWeight: "bold", marginTop: "30px" }}
        >
          What We Stand For
        </Typography>
        <Typography variant="body1" sx={{ marginTop: "10px", lineHeight: "1.8" }}>
          ✦ Creativity and individuality <br/>
          ✦ High-quality craftsmanship <br/>
          ✦ Sustainability and responsibility <br/>
          ✦ Building a strong fashion-forward community
        </Typography>

      </Box>
    </Grid>
  );
};

export default About;

