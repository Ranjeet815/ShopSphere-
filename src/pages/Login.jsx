import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Alert,
  Box,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useForm } from "react-hook-form";

import { useAuth } from "../context/AuthContext";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";

const Login = () => {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      setError("");

      await login(data);

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "grid",
        placeItems: "center",
        bgcolor: "#f5f5f5",
      }}
    >
      <Paper
        elevation={5}
        sx={{
          width: 400,
          p: 4,
        }}
      >
        <Typography
          variant="h4"
          align="center"
          mb={3}
        >
          Login
        </Typography>

        {error && (
          <Alert severity="error">
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={2} mt={2}>
            <CustomInput
              label="Username"
              {...register("username")}
            />

            <CustomInput
              label="Password"
              type="password"
              {...register("password")}
            />

            <CustomButton
              loading={loading}
              type="submit"
            >
              Login
            </CustomButton>
          </Stack>
        </form>

        <Typography mt={3}>
          Username : <b>emilys</b>
        </Typography>

        <Typography>
          Password : <b>emilyspass</b>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Login;