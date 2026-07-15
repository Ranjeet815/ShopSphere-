import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  Divider,
  Grid,
  Rating,
  Stack,
  Typography,
} from "@mui/material";

import Navbar from "../components/Navbar/Navbar";
import useProductService from "../services/productService";

const ProductDetails = () => {
  const { id } = useParams();

  const { getProductDetails } = useProductService();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const { data } = await getProductDetails(id);

      setProduct(data);
      setSelectedImage(data.thumbnail);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: 8,
          }}
        >
          <CircularProgress />
        </Box>
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Navbar />
        <Container sx={{ mt: 5 }}>
          <Alert severity="error">
            Product not found.
          </Alert>
        </Container>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Card>
          <CardContent>

            <Grid container spacing={4}>

              {/* Images */}

              <Grid item xs={12} md={5}>

                <Box
                  component="img"
                  src={selectedImage}
                  alt={product.title}
                  sx={{
                    width: "100%",
                    height: 400,
                    objectFit: "contain",
                    border: "1px solid #ddd",
                    borderRadius: 2,
                  }}
                />

                <Stack
                  direction="row"
                  spacing={2}
                  mt={2}
                  flexWrap="wrap"
                >
                  {product.images?.map((img, index) => (
                    <Box
                      key={index}
                      component="img"
                      src={img}
                      alt=""
                      onClick={() =>
                        setSelectedImage(img)
                      }
                      sx={{
                        width: 70,
                        height: 70,
                        cursor: "pointer",
                        border:
                          selectedImage === img
                            ? "2px solid blue"
                            : "1px solid #ccc",
                        borderRadius: 1,
                        objectFit: "cover",
                      }}
                    />
                  ))}
                </Stack>

              </Grid>

              {/* Details */}

              <Grid item xs={12} md={7}>

                <Typography variant="h4">
                  {product.title}
                </Typography>

                <Typography
                  color="text.secondary"
                  mt={1}
                >
                  {product.brand}
                </Typography>

                <Stack
                  direction="row"
                  spacing={2}
                  mt={2}
                  alignItems="center"
                >
                  <Rating
                    value={product.rating}
                    precision={0.5}
                    readOnly
                  />

                  <Typography>
                    ({product.rating})
                  </Typography>
                </Stack>

                <Typography
                  variant="h4"
                  color="primary"
                  mt={3}
                >
                  ${product.price}
                </Typography>

                <Chip
                  label={`${Math.round(
                    product.discountPercentage
                  )}% OFF`}
                  color="success"
                  sx={{ mt: 2 }}
                />

                <Typography mt={3}>
                  <strong>Category :</strong>{" "}
                  {product.category}
                </Typography>

                <Typography mt={2}>
                  <strong>Stock :</strong>{" "}
                  {product.stock}
                </Typography>

                <Divider sx={{ my: 3 }} />

                <Typography variant="body1">
                  {product.description}
                </Typography>

                <Stack
                  direction="row"
                  spacing={2}
                  mt={4}
                >
                  <Button
                    variant="contained"
                    size="large"
                  >
                    Add To Cart
                  </Button>

                  <Button
                    variant="outlined"
                    size="large"
                  >
                    Buy Now
                  </Button>
                </Stack>

              </Grid>

            </Grid>

          </CardContent>
        </Card>
      </Container>
    </>
  );
};

export default ProductDetails;