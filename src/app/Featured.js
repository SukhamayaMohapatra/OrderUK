import { Box, CardMedia, Stack, Typography } from "@mui/material";
import React from "react";

const Featured = () => {
  return (
    <>
      <Box
        sx={{
          display: { xs: "none", sm: "flex" },
          marginTop: "100px",
        }}
      >
        <Stack direction={"row"} sx={{ gap: "30px" }}>
          <Typography
            sx={{
              fontFamily: "Poppins",
              fontSize: "32px",
              fontWeight: "Bold",
              marginLeft: "100px",
              marginRight: "300px",
            }}
          >
            Up to -40% 🎊 Order.uk exclusive deals
          </Typography>

          <Typography
            sx={{
              fontFamily: "Poppins",
              fontSize: "16px",
              fontWeight: "Bold",
              marginTop: "10px",
              marginLeft: "250px",
            }}
          >
            Vegan
          </Typography>
          <Typography
            sx={{
              fontFamily: "Poppins",
              fontSize: "16px",
              fontWeight: "Bold",
              marginTop: "10px",
            }}
          >
            Sushi
          </Typography>
          <Box
            sx={{
              textAlign: "center",
              border: "1px solid #FC8A06",
              borderRadius: "24px",
              width: "130px",
              height: "50px",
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
              Pizza & Fast food
            </Typography>
          </Box>

          <Typography
            sx={{
              fontFamily: "Poppins",
              fontSize: "13px",
              fontWeight: "Bold",
              marginTop: "10px",
            }}
          >
            Offers
          </Typography>
        </Stack>
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "70px",
        }}
      >
        <Stack direction={"row"} sx={{ gap: "10px" }}>
          <CardMedia
            component={"image"}
            image="./images/Group10.png"
            alt="food image"
            sx={{ width: "496px", height: "325px" }}
          />
          <CardMedia
            component={"image"}
            image="./images/Group11.png"
            alt="food image"
            sx={{ width: "496px", height: "325px" }}
          />
          <CardMedia
            component={"image"}
            image="./images/Group12.png"
            alt="food image"
            sx={{ width: "496px", height: "325px" }}
          />
        </Stack>
      </Box>
    </>
  );
};

export default Featured;
