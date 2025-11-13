import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";

const About = () => {
  return (
    <>
      <Typography
        sx={{
          marginTop: "80px",
          fontFamily: "Poppins",
          fontSize: "32px",
          fontWeight: "Bold",
          marginLeft: "100px",
        }}
      >
        Order.uk Popular Categories 🤩
      </Typography>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "50px",
        }}
      >
        <Stack direction={"row"} sx={{ gap: "15px" }}>
          <Card sx={{ width: "238px", height: "266px", borderRadius: "12px" }}>
            <CardMedia
              sx={{ width: "238px", height: "203px" }}
              component={"image"}
              image="./images/Rectangle 13.png"
              alt="food image"
            />
            <CardContent sx={{ bgcolor: "#03081F", gap: "5px" }}>
              <Stack direction={"column"}>
                <Typography
                  sx={{
                    color: "#FC8A06",
                    fontFamily: "Poppins",
                    fontSize: "18px",
                    fontWeight: "Bold",
                  }}
                >
                  Burgers & Fast food
                </Typography>
                <Typography
                  sx={{
                    color: "#FFFFFF",
                    fontFamily: "Poppins",
                    fontSize: "13px",
                  }}
                >
                  21 Restaurants
                </Typography>
              </Stack>
            </CardContent>
          </Card>
          <Card sx={{ width: "238px", height: "266px", borderRadius: "12px" }}>
            <CardMedia
              sx={{ width: "238px", height: "203px" }}
              component={"image"}
              image="./images/Rectangle 15.png"
              alt="food image"
            />
            <CardContent sx={{ bgcolor: "#03081F", gap: "5px" }}>
              <Stack direction={"column"}>
                <Typography
                  sx={{
                    color: "#FC8A06",
                    fontFamily: "Poppins",
                    fontSize: "18px",
                    fontWeight: "Bold",
                  }}
                >
                  Salads
                </Typography>
                <Typography
                  sx={{
                    color: "#FFFFFF",
                    fontFamily: "Poppins",
                    fontSize: "13px",
                  }}
                >
                  32 Restaurants
                </Typography>
              </Stack>
            </CardContent>
          </Card>
          <Card sx={{ width: "238px", height: "266px", borderRadius: "12px" }}>
            <CardMedia
              sx={{ width: "238px", height: "203px" }}
              component={"image"}
              image="./images/Rectangle 17.png"
              alt="food image"
            />
            <CardContent sx={{ bgcolor: "#03081F", gap: "5px" }}>
              <Stack direction={"column"}>
                <Typography
                  sx={{
                    color: "#FC8A06",
                    fontFamily: "Poppins",
                    fontSize: "18px",
                    fontWeight: "Bold",
                  }}
                >
                  Pasta & Casuals
                </Typography>
                <Typography
                  sx={{
                    color: "#FFFFFF",
                    fontFamily: "Poppins",
                    fontSize: "13px",
                  }}
                >
                  4 Restaurants
                </Typography>
              </Stack>
            </CardContent>
          </Card>
          <Card sx={{ width: "238px", height: "266px", borderRadius: "12px" }}>
            <CardMedia
              sx={{ width: "238px", height: "203px" }}
              component={"image"}
              image="./images/Rectangle 19.png"
              alt="food image"
            />
            <CardContent sx={{ bgcolor: "#03081F", gap: "5px" }}>
              <Stack direction={"column"}>
                <Typography
                  sx={{
                    color: "#FC8A06",
                    fontFamily: "Poppins",
                    fontSize: "18px",
                    fontWeight: "Bold",
                  }}
                >
                  Pizza
                </Typography>
                <Typography
                  sx={{
                    color: "#FFFFFF",
                    fontFamily: "Poppins",
                    fontSize: "13px",
                  }}
                >
                  32 Restaurants
                </Typography>
              </Stack>
            </CardContent>
          </Card>
          <Card sx={{ width: "238px", height: "266px", borderRadius: "12px" }}>
            <CardMedia
              sx={{ width: "238px", height: "203px" }}
              component={"image"}
              image="./images/Rectangle 21.png"
              alt="food image"
            />
            <CardContent sx={{ bgcolor: "#03081F", gap: "5px" }}>
              <Stack direction={"column"}>
                <Typography
                  sx={{
                    color: "#FC8A06",
                    fontFamily: "Poppins",
                    fontSize: "18px",
                    fontWeight: "Bold",
                  }}
                >
                  Breakfast
                </Typography>
                <Typography
                  sx={{
                    color: "#FFFFFF",
                    fontFamily: "Poppins",
                    fontSize: "13px",
                  }}
                >
                  4 Restaurants
                </Typography>
              </Stack>
            </CardContent>
          </Card>
          <Card sx={{ width: "238px", height: "266px", borderRadius: "12px" }}>
            <CardMedia
              sx={{ width: "238px", height: "203px" }}
              component={"image"}
              image="./images/Rectangle 23.png"
              alt="food image"
            />
            <CardContent sx={{ bgcolor: "#03081F", gap: "5px" }}>
              <Stack direction={"column"}>
                <Typography
                  sx={{
                    color: "#FC8A06",
                    fontFamily: "Poppins",
                    fontSize: "18px",
                    fontWeight: "Bold",
                  }}
                >
                  Soups
                </Typography>
                <Typography
                  sx={{
                    color: "#FFFFFF",
                    fontFamily: "Poppins",
                    fontSize: "13px",
                  }}
                >
                  32 Restaurants
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      </Box>
      <Typography
        sx={{
          marginTop: "80px",
          fontFamily: "Poppins",
          fontSize: "32px",
          fontWeight: "Bold",
          marginLeft: "100px",
        }}
      >
        Popular Restaurants
      </Typography>
      <Box
        sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        <Stack direction={"row"} sx={{ gap: "15px", marginTop: "50px" }}>
          <CardMedia
            sx={{ width: "238px", height: "266px" }}
            component={"image"}
            image="./images/Group 16.png"
            alt="food image"
          />
          <CardMedia
            sx={{ width: "238px", height: "266px" }}
            component={"image"}
            image="./images/Group 17.png"
            alt="food image"
          />
          <CardMedia
            sx={{ width: "238px", height: "266px" }}
            component={"image"}
            image="./images/Group 18.png"
            alt="food image"
          />
          <CardMedia
            sx={{ width: "238px", height: "266px" }}
            component={"image"}
            image="./images/Group 19.png"
            alt="food image"
          />
          <CardMedia
            sx={{ width: "238px", height: "266px" }}
            component={"image"}
            image="./images/Group 20.png"
            alt="food image"
          />
          <CardMedia
            sx={{ width: "238px", height: "266px" }}
            component={"image"}
            image="./images/Group 21.png"
            alt="food image"
          />
        </Stack>
      </Box>
    </>
  );
};

export default About;
