import { Box, CardMedia, Stack, Typography } from "@mui/material";
import React from "react";

const Dashboard = () => {
  return (
    <Box sx={{ display: { xs: "none", sm: "block" } }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "80px",
        }}
      >
        <CardMedia
          sx={{ width: "1533px", height: "661px" }}
          component={"image"}
          image="./images/Dashboard1.png"
          alt="food image"
        />
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "50px",
        }}
      >
        <Stack direction={"row"} sx={{ gap: "20px" }}>
          <CardMedia
            sx={{ width: "754px", height: "425px" }}
            component={"image"}
            image="./images/Dashboard2.png"
            alt="food image"
          />
          <CardMedia
            sx={{ width: "754px", height: "425px" }}
            component={"image"}
            image="./images/Dashboard3.png"
            alt="food image"
          />
        </Stack>
      </Box>
      <Box
        sx={{
          bgcolor: "#D9D9D9",
          marginLeft: "200px",
          width: "1527px",
          height: "822px",
          display: "flex",
          justifyContent: "center",
          marginTop: "100px",
        }}
      >
        <Stack direction={"column"}>
          <Stack direction={"row"} sx={{ gap: "30px", marginTop: "150px" }}>
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontSize: "32px",
                fontWeight: "Bold",
                marginRight: "200px",
              }}
            >
              Know more about us!
            </Typography>
            <Box
              sx={{
                textAlign: "center",
                border: "1px solid #FC8A06",
                borderRadius: "24px",
                width: "219px",
                height: "60px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                marginTop: "-5px",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "16px",
                  fontWeight: "Bold",
                  color: "#FC8A06",
                }}
              >
                Frequent Questions
              </Typography>
            </Box>
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontSize: "16px",
                fontWeight: "Bold",
                marginTop: "10px",
              }}
            >
              Who we are ?
            </Typography>
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontSize: "16px",
                fontWeight: "Bold",
                marginTop: "10px",
              }}
            >
              Partner Program
            </Typography>

            <Typography
              sx={{
                fontFamily: "Poppins",
                fontSize: "16px",
                fontWeight: "Bold",
                marginTop: "10px",
              }}
            >
              Help & Support
            </Typography>
          </Stack>
          <CardMedia
            sx={{ width: "1290px", height: "526px" }}
            component={"image"}
            image="./images/Dashboard1.png"
            alt="food image"
          />
        </Stack>
      </Box>
    </Box>
  );
};

export default Dashboard;
