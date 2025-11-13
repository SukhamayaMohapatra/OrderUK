import {
  Box,
  Button,
  CardMedia,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import React from "react";

const HeroSection = () => {
  return (
    <>
      <Box
        sx={{
          display: { xs: "flex", sm: "none" },
        }}
      >
        <Box
          sx={{
            backgroundImage: `url(${"./images/Rectangle2.png"})`,
            borderRadius: "12px",
            width: "403px",
            height: "283px",
            marginLeft: "5px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <Stack direction={"column"}>
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontSize: "12px",
                color: "white",
                width: "287px",
                marginLeft: "10px",
              }}
            >
              Order Restaurant food, takeaway and groceries.
            </Typography>
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontSize: "34px",
                color: "white",
                width: "321px",
                fontWeight: "Bold",
              }}
            >
              Feast Your Senses,
            </Typography>
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontSize: "34px",
                color: "#FC8A06",
                width: "321px",
                fontWeight: "Bold",
                marginTop: "-10px",
              }}
            >
              Fast and Fresh
            </Typography>
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontSize: "13px",
                color: "white",
                width: "298px",
              }}
            >
              Enter a postcode to see what we deliver
            </Typography>
            <Stack
              direction={"row"}
              sx={{ marginTop: "20px", marginLeft: "10px" }}
            >
              <TextField
                placeholder="Enter Your Text "
                sx={{
                  width: "293px",
                  height: "57px",
                  bgcolor: "white",
                  borderRadius: "40px",
                }}
              />
              <Button
                sx={{
                  bgcolor: "#FC8A06",
                  width: "57px",
                  height: "57px",
                  borderRadius: "40px",
                  color: "white",
                  textTransform: "none",
                  fontFamily: "Poppins",
                  fontSize: "16px",
                  fontWeight: "Bold",
                  marginLeft: "-60px",
                }}
              >
                <KeyboardArrowRightIcon
                  fontSize="large"
                  sx={{
                    color: "#FC8A06",
                    bgcolor: "black",
                    borderRadius: "40px",
                  }}
                />
              </Button>
            </Stack>
          </Stack>
        </Box>
      </Box>

      <Box
        sx={{
          display: { xs: "none", sm: "flex", marginTop: "100px" },
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            width: "1528px",
            height: "610px",
            backgroundImage: `url(${"./images/Rectangle2.png"})`,
            backgroundRepeat: "no-repeat",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box sx={{ marginLeft: "30px" }}>
            <Stack direction={"column"}>
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "16px",
                  color: "white",
                  width: "383px",
                }}
              >
                Order Restaurant food, takeaway and groceries.
              </Typography>
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "54px",
                  color: "white",
                  width: "509px",
                  fontWeight: "Bold",
                }}
              >
                Feast Your Senses,
              </Typography>
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "54px",
                  color: "#FC8A06",
                  width: "509px",
                  fontWeight: "Bold",
                }}
              >
                Fast and Fresh
              </Typography>
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "16px",
                  color: "white",
                  width: "383px",
                }}
              >
                Enter a postcode to see what we deliver
              </Typography>
              <Stack direction={"row"} sx={{ marginTop: "30px" }}>
                <TextField
                  placeholder="Enter Your Text "
                  sx={{
                    width: "373px",
                    height: "57px",
                    bgcolor: "white",
                    borderRadius: "40px",
                  }}
                />
                <Button
                  sx={{
                    bgcolor: "#FC8A06",
                    width: "188px",
                    height: "57px",
                    borderRadius: "40px",
                    color: "white",
                    textTransform: "none",
                    fontFamily: "Poppins",
                    fontSize: "16px",
                    fontWeight: "Bold",
                    marginLeft: "-140px",
                  }}
                >
                  Search
                </Button>
              </Stack>
            </Stack>
          </Box>
          <CardMedia
            image="./images/AvatarBW.png"
            alt="b/w image"
            sx={{
              width: "400px",
              height: "450px",
              marginLeft: "20px",
              marginTop: "180px",
            }}
          />
          <CardMedia
            image="./images/Avatar.png"
            alt="b/w image"
            sx={{
              marginTop: "180px",
              width: "400px",
              height: "450px",
              marginLeft: "-250px",
              marginRight: "-300px",
              zIndex: "900",
            }}
          />
          <Box
            sx={{
              marginTop: "40px",
              bgcolor: "#FC8A06",
              height: "580px",
              width: "800px",
              borderRadius: "450px 0px 0px 0px",
            }}
          >
            <CardMedia
              component={"image"}
              image="./images/1.png"
              alt="notification"
              sx={{
                width: "30px",
                height: "65px",
                marginLeft: "450px",
                marginTop: "10px",
              }}
            />
            <CardMedia
              component={"image"}
              image="./images/notification1.png"
              alt="notification"
              sx={{
                width: "390px",
                height: "127px",
                marginLeft: "150px",
              }}
            />
            <CardMedia
              component={"image"}
              image="./images/2.png"
              alt="notification"
              sx={{
                width: "30px",
                height: "45px",
                marginLeft: "550px",
              }}
            />
            <CardMedia
              component={"image"}
              image="./images/notification1.png"
              alt="notification"
              sx={{
                width: "390px",
                height: "127px",
                marginLeft: "250px",
              }}
            />
            <CardMedia
              component={"image"}
              image="./images/3.png"
              alt="notification"
              sx={{
                width: "30px",
                height: "45px",
                marginLeft: "590px",
              }}
            />
            <CardMedia
              component={"image"}
              image="./images/notification1.png"
              alt="notification"
              sx={{
                width: "390px",
                height: "127px",
                marginLeft: "240px",
              }}
            />
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default HeroSection;
