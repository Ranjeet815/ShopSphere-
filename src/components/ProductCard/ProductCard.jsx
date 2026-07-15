import { useNavigate } from "react-router-dom";
import {
    Card,
    CardMedia,
    CardContent,
    CardActions,
    Typography,
    Button,
    IconButton,
    Chip,
    Stack,
    Rating,
    Box,
} from "@mui/material";
import { useCart } from "../../context/CartContext";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { useWishlist } from "../../context/WishlistContext";

const ProductCard = ({ product }) => {
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const {
        addToWishlist,
        removeFromWishlist,
        isWishlisted,
    } = useWishlist();
    const handleView = () => {
        navigate(`/products/${product.id}`);
    };

    return (
        <Card
            sx={{
                borderRadius: 3,
                transition: "0.3s",
                "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: 6,
                },
            }}
        >
            {/* Product Image */}
            <Box sx={{ position: "relative" }}>
                <CardMedia
                    component="img"
                    height="220"
                    image={product.thumbnail}
                    alt={product.title}
                    sx={{
                        objectFit: "contain",
                        p: 2,
                    }}
                />

                {/* Wishlist */}
                <IconButton
                    sx={{
                        position: "absolute",
                        top: 10,
                        right: 10,
                        bgcolor: "#fff",
                    }}
                >
                    <FavoriteBorderIcon color="error" />
                </IconButton>

                {/* Discount */}
                <Chip
                    label={`${Math.round(product.discountPercentage)}% OFF`}
                    color="success"
                    size="small"
                    sx={{
                        position: "absolute",
                        left: 10,
                        top: 10,
                    }}
                />
            </Box>

            <CardContent>

                <Typography
                    variant="h6"
                    noWrap
                >
                    {product.title}
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                        height: 40,
                        overflow: "hidden",
                    }}
                >
                    {product.description}
                </Typography>

                <Stack
                    direction="row"
                    spacing={1}
                    alignItems="center"
                    mt={2}
                >
                    <Rating
                        value={product.rating}
                        precision={0.5}
                        readOnly
                        size="small"
                    />

                    <Typography variant="body2">
                        ({product.rating})
                    </Typography>
                </Stack>

                <Stack
                    direction="row"
                    spacing={2}
                    alignItems="center"
                    mt={2}
                >
                    <Typography
                        variant="h6"
                        color="primary"
                    >
                        ${product.price}
                    </Typography>

                    <Typography
                        color="success.main"
                        fontWeight="bold"
                    >
                        {Math.round(product.discountPercentage)}% OFF
                    </Typography>
                </Stack>

                <Typography
                    variant="body2"
                    color={
                        product.stock > 0
                            ? "green"
                            : "red"
                    }
                    mt={1}
                >
                    {product.stock > 0
                        ? `In Stock (${product.stock})`
                        : "Out of Stock"}
                </Typography>

            </CardContent>

            <CardActions
                sx={{
                    px: 2,
                    pb: 2,
                }}
            >
                <Button
                    variant="contained"
                    fullWidth
                    onClick={() => addToCart(product)}
                >
                    Add To Cart
                </Button>

                <Button
                    variant="outlined"
                    startIcon={<VisibilityOutlinedIcon />}
                    onClick={handleView}
                    fullWidth
                >
                    View
                </Button>
            </CardActions>
        </Card>
    );
};

export default ProductCard;