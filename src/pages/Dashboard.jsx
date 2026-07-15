import {
  Avatar,
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";

import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <>
      <Navbar />

      <Box
        sx={{
          p: 4,
          background: "#f5f5f5",
          minHeight: "100vh",
        }}
      >
        <Card
          sx={{
            maxWidth: 900,
            mx: "auto",
            p: 3,
          }}
        >
          <CardContent>

            <Box
              display="flex"
              alignItems="center"
              gap={3}
              mb={4}
            >
              <Avatar
                src={user.image}
                sx={{
                  width: 100,
                  height: 100,
                }}
              />

              <Box>
                <Typography variant="h4">
                  {user.firstName} {user.lastName}
                </Typography>

                <Typography color="text.secondary">
                  {user.email}
                </Typography>
              </Box>
            </Box>

            <Grid container spacing={3}>

              <Grid item xs={6}>
                <Typography>
                  <b>Username</b>
                </Typography>
                <Typography>{user.username}</Typography>
              </Grid>

              <Grid item xs={6}>
                <Typography>
                  <b>Gender</b>
                </Typography>
                <Typography>{user.gender}</Typography>
              </Grid>

              <Grid item xs={6}>
                <Typography>
                  <b>Phone</b>
                </Typography>
                <Typography>{user.phone}</Typography>
              </Grid>

              <Grid item xs={6}>
                <Typography>
                  <b>Age</b>
                </Typography>
                <Typography>{user.age}</Typography>
              </Grid>

              <Grid item xs={6}>
                <Typography>
                  <b>Birth Date</b>
                </Typography>
                <Typography>{user.birthDate}</Typography>
              </Grid>

              <Grid item xs={6}>
                <Typography>
                  <b>Blood Group</b>
                </Typography>
                <Typography>{user.bloodGroup}</Typography>
              </Grid>

            </Grid>

          </CardContent>
        </Card>
      </Box>
    </>
  );
};

export default Dashboard;