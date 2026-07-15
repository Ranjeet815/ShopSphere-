import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Stack,
  Typography,
} from "@mui/material";

const banners = [
  {
    id: 1,
    title: "Big Shopping Days",
    subtitle: "Up to 70% OFF",
    image: "https://picsum.photos/1200/400?random=1",
  },
  {
    id: 2,
    title: "Latest Electronics",
    subtitle: "Best Deals Available",
    image: "https://picsum.photos/1200/400?random=2",
  },
  {
    id: 3,
    title: "Fashion Collection",
    subtitle: "Trending Styles",
    image: "https://picsum.photos/1200/400?random=3",
  },
];

const Banner = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const nextBanner = () => {
    setCurrent((prev) => (prev + 1) % banners.length);
  };

  const previousBanner = () => {
    setCurrent((prev) =>
      prev === 0 ? banners.length - 1 : prev - 1
    );
  };

  return (
    <Box
      sx={{
        width: "100%",
        height: 350,
        mt: 2,
        borderRadius: 2,
        overflow: "hidden",
        position: "relative",
      }}
    >
      <Box
        component="img"
        src={banners[current].image}
        alt={banners[current].title}
        sx={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          bgcolor: "rgba(0,0,0,0.35)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 4,
        }}
      >
        <Stack spacing={2}>
          <Typography
            variant="h3"
            color="white"
            fontWeight="bold"
          >
            {banners[current].title}
          </Typography>

          <Typography
            variant="h5"
            color="white"
          >
            {banners[current].subtitle}
          </Typography>

          <Button
            variant="contained"
            color="warning"
            sx={{ width: 150 }}
          >
            Shop Now
          </Button>
        </Stack>

        <Stack
          direction="row"
          spacing={2}
        >
          <Button
            variant="contained"
            onClick={previousBanner}
          >
            Prev
          </Button>

          <Button
            variant="contained"
            onClick={nextBanner}
          >
            Next
          </Button>
        </Stack>
      </Box>
    </Box>
  );
};

export default Banner;