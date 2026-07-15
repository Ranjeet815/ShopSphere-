import { useState } from "react";
import { Box, Container } from "@mui/material";

import Navbar from "../components/Navbar/Navbar";
import Banner from "../components/Banner/Banner";
import CategoryList from "../components/CategoryList/CategoryList";
import ProductGrid from "../components/ProductGrid/ProductGrid";

const Home = () => {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");

  const handleCategoryChange = (category) => {
    setCategory(category);
  };

  const handleSearch = (value) => {
    setSearch(value);
  };

  return (
    <>
      {/* Navbar */}
      <Navbar onSearch={handleSearch} />

      {/* Main Content */}
      <Box
        sx={{
          backgroundColor: "#f1f3f6",
          minHeight: "100vh",
          pb: 4,
        }}
      >
        <Container maxWidth="xl">

          {/* Banner */}
          <Banner />

          {/* Categories */}
          <Box mt={3}>
            <CategoryList
              onCategoryChange={handleCategoryChange}
            />
          </Box>

          {/* Products */}
          <Box mt={4}>
            <ProductGrid
              category={category}
              search={search}
            />
          </Box>

        </Container>
      </Box>
    </>
  );
};

export default Home;