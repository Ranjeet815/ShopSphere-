import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  CircularProgress,
  Grid,
} from "@mui/material";

import ProductCard from "../ProductCard/ProductCard";
import useProductService from "../../services/productService";

const ProductGrid = ({ category = "all", search = "" }) => {
  const {
    getProducts,
    getProductsByCategory,
    searchProducts,
  } = useProductService();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, [category, search]);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      let response;

      if (search) {
        response = await searchProducts(search);
      } else if (category !== "all") {
        response = await getProductsByCategory(category);
      } else {
        response = await getProducts();
      }

      setProducts(response.data.products);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        mt={5}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!products.length) {
    return (
      <Alert severity="info">
        No Products Found
      </Alert>
    );
  }

  return (
    <Grid container spacing={3} mt={1}>
      {products.map((product) => (
        <Grid
          item
          xs={12}
          sm={6}
          md={4}
          lg={3}
          key={product.id}
        >
          <ProductCard product={product} />
        </Grid>
      ))}
    </Grid>
  );
};

export default ProductGrid;