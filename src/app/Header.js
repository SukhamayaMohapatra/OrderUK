"use client";
import React, { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { Button, CardMedia, Drawer, Stack } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import MenuIcon from "@mui/icons-material/Menu";

const Header = () => {
  const [mobile, setMobile] = useState(false);
  const handleToggle = () => {
    setMobile(!mobile);
  };
  const drawer = (
    <Box onClick={handleToggle} sx={{ gap: "48px", bgcolor: "transparent" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "10px",
        }}
      >
        <CardMedia
          component={"image"}
          image="./images/LOGO.png"
          alt="Logo img"
          sx={{ width: "180px", height: "45px" }}
        />
      </Box>

      <Typography
        sx={{
          marginTop: "7px",
          fontSize: "14px",
          fontWeight: "600",
          fontFamily: "Inter",

          height: "36px",
          bgcolor: "transparent",
          textAlign: "center",
        }}
      >
        Home
      </Typography>

      <Typography
        sx={{
          fontSize: "14px",
          fontWeight: "00",
          fontFamily: "Inter",

          height: "36px",
          bgcolor: "transparent",
          color: "#434D56",
          textAlign: "center",
        }}
      >
        Browse Menu
      </Typography>

      <Typography
        sx={{
          fontSize: "14px",
          fontWeight: "400",
          fontFamily: "Inter",

          height: "36px",
          bgcolor: "transparent",
          textAlign: "center",
        }}
      >
        Restaurants
      </Typography>

      <Typography
        sx={{
          fontSize: "14px",
          fontWeight: "400",
          fontFamily: "Inter",
          height: "36px",
          bgcolor: "transparent",
          color: "#434D56",
          textAlign: "center",
        }}
      >
        Track Orders
      </Typography>
      <Button
        sx={{
          marginLeft: "20px",
          width: "200px",
          height: "40px",
          borderRadius: "24px",
          bgcolor: "black",
          color: "white",
          textTransform: "none",
          gap: "10px",
        }}
      >
        <PersonIcon
          sx={{
            borderRadius: "40px",
            bgcolor: "#FC8A06",
            color: "black",
          }}
        />
        Login/Signup
      </Button>
    </Box>
  );
  return (
    <>
      <Box sx={{ display: { xs: "block", sm: "none" } }}>
        <AppBar position="fixed" sx={{ bgcolor: "white", boxShadow: "none" }}>
          <Toolbar>
            <Box sx={{ flexGrow: 1 }}>
              <CardMedia
                component={"image"}
                image="./images/LOGO.png"
                alt="Logo img"
                sx={{ width: "154px", height: "38px" }}
              />
            </Box>

            <MenuIcon
              onClick={handleToggle}
              sx={{ height: "65px", width: "65px", color: "black" }}
            />
          </Toolbar>
        </AppBar>
        <Drawer
          slotProps={{
            backdrop: {
              style: {
                backgroundColor: "transparent",
              },
            },
          }}
          anchor="right"
          variant="temporary"
          open={mobile}
          onClose={handleToggle}
          sx={{
            position: "sticky",
            display: { xs: "block", sm: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: "240px",
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>
      <Box sx={{ display: { xs: "none", sm: "block" } }}>
        <AppBar position="fixed" sx={{ bgcolor: "white", boxShadow: "none" }}>
          <Toolbar>
            <Box sx={{ flexGrow: 1 }}>
              <CardMedia
                component={"image"}
                image="./images/LOGO.png"
                alt="Logo img"
                sx={{ width: "215px", height: "53px" }}
              />
            </Box>

            <Stack direction={"row"} sx={{ gap: "30px" }}>
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "18px",
                  color: "white",
                  bgcolor: "#FC8A06",
                  width: "90px",
                  height: "35px",
                  borderRadius: "12px",
                  fontWeight: "Bold",
                  textAlign: "center",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                Home
              </Typography>

              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "18px",
                  color: "Black",
                  fontWeight: "Bold",
                  marginTop: "5px",
                }}
              >
                Browse Menu
              </Typography>
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "18px",
                  color: "Black",
                  fontWeight: "Bold",
                  marginTop: "5px",
                }}
              >
                Special Offers
              </Typography>
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "18px",
                  color: "Black",
                  fontWeight: "Bold",
                  marginTop: "5px",
                }}
              >
                Restaurants
              </Typography>
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "18px",
                  color: "Black",
                  fontWeight: "Bold",
                  marginTop: "5px",
                }}
              >
                Track Orders
              </Typography>
              <Button
                sx={{
                  width: "234px",
                  height: "40px",
                  borderRadius: "24px",
                  bgcolor: "black",
                  color: "white",
                  textTransform: "none",
                  gap: "10px",
                }}
              >
                <PersonIcon
                  sx={{
                    borderRadius: "40px",
                    bgcolor: "#FC8A06",
                    color: "black",
                  }}
                />
                Login/Signup
              </Button>
            </Stack>
          </Toolbar>
        </AppBar>
      </Box>
    </>
  );
};

export default Header;
