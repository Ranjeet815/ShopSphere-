import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  TextField,
  Avatar,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <AppBar position="static" color="primary">
      <Toolbar>

        {/* Logo */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: "bold",
            cursor: "pointer",
            mr: 4,
          }}
        >
          ReactAuth
        </Typography>

        {/* Search */}
        <Box sx={{ flexGrow: 1 }}>
          <TextField
            size="small"
            placeholder="Search..."
            sx={{
              width: "60%",
              bgcolor: "#fff",
              borderRadius: 1,
            }}
          />
        </Box>

        {/* User */}
        <Avatar
          src={user?.image}
          sx={{ width: 36, height: 36, mr: 2 }}
        />

        <Typography sx={{ mr: 2 }}>
          {user?.firstName}
        </Typography>

        <Button
          variant="contained"
          color="error"
          onClick={handleLogout}
        >
          Logout
        </Button>

      </Toolbar>
    </AppBar>
  );
};

export default Navbar;