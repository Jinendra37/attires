"use client"
import React, { useState } from "react";
import { Box, Button } from "@mui/material";
import Image from "next/image";

const Carousel = () => {
  const slides = [
    "/dropgreen.jpg",
    "/dropshoulder.jpg",
    "/dropwhite.jpg",
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <Box sx={{ position: "relative", width: 1000, height: 600, overflow: "hidden", marginTop:"100px"}}>
      <Image width={500} height={500}
        src={slides[current]}
        alt="carousel"
        style={{ width: "300px", height: "300px", objectFit: "cover" }}
      />

      {/* Controls */}
      <Button
        onClick={prevSlide}
        sx={{ position: "absolute", top: "50%", left: "10px" }}
      >
        ←
      </Button>
      <Button
        onClick={nextSlide}
        sx={{ position: "absolute", top: "50%", right: "10px" }}
      >
        →
      </Button>
    </Box>
  );
};

export default Carousel;
