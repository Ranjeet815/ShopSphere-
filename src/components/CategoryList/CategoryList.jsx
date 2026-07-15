import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardActionArea,
  CircularProgress,
  Typography,
} from "@mui/material";

import useProductService from "../../services/productService";

const CategoryList = ({ onCategoryChange }) => {
  const { getCategories } = useProductService();

  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data } = await getCategories();

      setCategories(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategory = (category) => {
    setSelectedCategory(category);
    onCategoryChange?.(category);
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        my={3}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        overflowX: "auto",
        py: 2,
        px: 1,
        "&::-webkit-scrollbar": {
          display: "none",
        },
      }}
    >
      <Card
        sx={{
          minWidth: 120,
          background:
            selectedCategory === "all"
              ? "#1976d2"
              : "#fff",
          color:
            selectedCategory === "all"
              ? "#fff"
              : "#000",
        }}
      >
        <CardActionArea
          sx={{ p: 2 }}
          onClick={() => handleCategory("all")}
        >
          <Typography
            align="center"
            fontWeight="bold"
          >
            All
          </Typography>
        </CardActionArea>
      </Card>

      {categories.map((category) => (
        <Card
          key={category.slug}
          sx={{
            minWidth: 150,
            background:
              selectedCategory === category.slug
                ? "#1976d2"
                : "#fff",
            color:
              selectedCategory === category.slug
                ? "#fff"
                : "#000",
          }}
        >
          <CardActionArea
            sx={{ p: 2 }}
            onClick={() =>
              handleCategory(category.slug)
            }
          >
            <Typography
              align="center"
              sx={{
                textTransform: "capitalize",
                fontWeight: "bold",
              }}
            >
              {category.name}
            </Typography>
          </CardActionArea>
        </Card>
      ))}
    </Box>
  );
};

export default CategoryList;