import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  Grid,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";

import Navbar from "../components/Navbar/Navbar";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const {
    cart,
    loading,
    updateQuantity,
    removeCart,
  } = useCart();

  if (loading) {
    return (
      <>
        <Navbar />
        <Typography align="center" mt={5}>
          Loading...
        </Typography>
      </>
    );
  }

  if (!cart || cart.products.length === 0) {
    return (
      <>
        <Navbar />

        <Container sx={{ mt: 5 }}>
          <Typography variant="h4" align="center">
            🛒 Your Cart is Empty
          </Typography>
        </Container>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <Container maxWidth="xl" sx={{ mt: 4 }}>
        <Grid container spacing={3}>

          {/* Cart Items */}

          <Grid item xs={12} md={8}>

            {cart.products.map((item) => (
              <Card
                key={item.id}
                sx={{ mb: 2 }}
              >
                <CardContent>

                  <Grid
                    container
                    spacing={2}
                    alignItems="center"
                  >

                    <Grid item xs={3}>
                      <Avatar
                        variant="rounded"
                        src={item.thumbnail}
                        sx={{
                          width: 120,
                          height: 120,
                        }}
                      />
                    </Grid>

                    <Grid item xs={5}>
                      <Typography variant="h6">
                        {item.title}
                      </Typography>

                      <Typography>
                        ${item.price}
                      </Typography>

                      <Typography color="success.main">
                        {item.discountPercentage}% OFF
                      </Typography>
                    </Grid>

                    <Grid item xs={2}>

                      <Stack
                        direction="row"
                        alignItems="center"
                      >
                        <IconButton
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity - 1
                            )
                          }
                        >
                          <RemoveIcon />
                        </IconButton>

                        <Typography>
                          {item.quantity}
                        </Typography>

                        <IconButton
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity + 1
                            )
                          }
                        >
                          <AddIcon />
                        </IconButton>
                      </Stack>

                    </Grid>

                    <Grid item xs={2}>

                      <IconButton
                        color="error"
                        onClick={removeCart}
                      >
                        <DeleteIcon />
                      </IconButton>

                    </Grid>

                  </Grid>

                </CardContent>
              </Card>
            ))}

          </Grid>

          {/* Order Summary */}

          <Grid item xs={12} md={4}>

            <Card>

              <CardContent>

                <Typography
                  variant="h5"
                  gutterBottom
                >
                  Order Summary
                </Typography>

                <Divider sx={{ mb: 2 }} />

                <Box
                  display="flex"
                  justifyContent="space-between"
                  mb={2}
                >
                  <Typography>
                    Total Products
                  </Typography>

                  <Typography>
                    {cart.totalProducts}
                  </Typography>
                </Box>

                <Box
                  display="flex"
                  justifyContent="space-between"
                  mb={2}
                >
                  <Typography>
                    Quantity
                  </Typography>

                  <Typography>
                    {cart.totalQuantity}
                  </Typography>
                </Box>

                <Box
                  display="flex"
                  justifyContent="space-between"
                  mb={3}
                >
                  <Typography fontWeight="bold">
                    Total
                  </Typography>

                  <Typography
                    fontWeight="bold"
                    color="primary"
                  >
                    ${cart.total}
                  </Typography>
                </Box>

                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                >
                  Proceed To Checkout
                </Button>

              </CardContent>

            </Card>

          </Grid>

        </Grid>
      </Container>
    </>
  );
};

export default Cart;