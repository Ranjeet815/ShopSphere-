import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    AppBar,
    Avatar,
    Badge,
    Box,
    Button,
    Divider,
    IconButton,
    Menu,
    MenuItem,
    Toolbar,
    Typography,
} from "@mui/material";

import HomeIcon from "@mui/icons-material/Home";
import CategoryIcon from "@mui/icons-material/Category";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";

import SearchBar from "../SearchBar/SearchBar";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
    import { useWishlist } from "../../context/WishlistContext";

const Navbar = ({ onSearch }) => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const { wishlist } = useWishlist();
    const { cart } = useCart();

    const [anchorEl, setAnchorEl] = useState(null);

    const open = Boolean(anchorEl);

    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        logout();
        navigate("/");
        handleMenuClose();
    };

    return (
        <AppBar
            position="sticky"
            elevation={1}
            sx={{
                backgroundColor: "#1976d2",
            }}
        >
            <Toolbar>

                {/* Logo */}

                <Typography
                    variant="h5"
                    fontWeight="bold"
                    sx={{
                        cursor: "pointer",
                        mr: 4,
                    }}
                    onClick={() => navigate("/")}
                >
                    ReactShop
                </Typography>

                {/* Search */}

                <Box
                    sx={{
                        flex: 1,
                        maxWidth: 550,
                        mr: 3,
                    }}
                >
                    <SearchBar
                        onSearch={onSearch}
                    />
                </Box>

                {/* Navigation */}

                <Button
                    color="inherit"
                    startIcon={<HomeIcon />}
                    onClick={() => navigate("/")}
                >
                    Home
                </Button>

                <Button
                    color="inherit"
                    startIcon={<CategoryIcon />}
                >
                    Categories
                </Button>

                {/* Wishlist */}

                <IconButton color="inherit">
                    <Badge
                        badgeContent={wishlist.length}
                        color="error"
                    >
                        <FavoriteBorderIcon />
                    </Badge>
                </IconButton>

                {/* Cart */}

                <IconButton
                    color="inherit"
                    onClick={() => navigate("/cart")}
                >
                    <Badge
                        badgeContent={cart?.totalQuantity || 0}
                        color="error"
                    >
                        <ShoppingCartOutlinedIcon />
                    </Badge>
                </IconButton>

                {/* User */}

                <IconButton
                    color="inherit"
                    onClick={handleMenuOpen}
                >
                    <Avatar
                        src={user?.image}
                        alt={user?.firstName}
                    />
                </IconButton>

                {/* Menu */}

                <Menu
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleMenuClose}
                >
                    <MenuItem disabled>
                        <PersonIcon sx={{ mr: 1 }} />

                        {user?.firstName} {user?.lastName}
                    </MenuItem>

                    <Divider />

                    <MenuItem
                        onClick={handleLogout}
                    >
                        <LogoutIcon sx={{ mr: 1 }} />

                        Logout
                    </MenuItem>
                </Menu>

            </Toolbar>
        </AppBar>
    );
};

export default Navbar;