import { Box, CardMedia, Divider, Stack, Typography } from "@mui/material";
import React from "react";
import Image from "next/image";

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
                marginLeft: "90px",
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
          <Box
            sx={{
              marginTop: "50px",
              backgroundImage: `url(${"./images/Rectangle2.png"})`,
              backgroundSize: "cover",
              width: "1290px",
              height: "526px",
              borderRadius: "12px",
            }}
          >
            <Stack direction={"row"}>
              <Stack
                direction={"column"}
                sx={{
                  marginLeft: "30px",
                  marginTop: "50px",
                  textAlign: "center",
                }}
              >
                <Typography
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    width: "346px",
                    height: "62px",
                    bgcolor: "#FC8A06",
                    color: "#000000",
                    fontFamily: "Poppins",
                    fontSize: "18px",
                    fontWeight: "Bold",
                    borderRadius: "49px",
                    marginTop: "20px",
                  }}
                >
                  How does Order.UK work?
                </Typography>
                <Typography
                  sx={{
                    color: "#FFFFFF",
                    fontFamily: "Poppins",
                    fontSize: "18px",
                    fontWeight: "Bold",
                    marginTop: "20px",
                  }}
                >
                  What payment methods are accepted?
                </Typography>
                <Typography
                  sx={{
                    color: "#FFFFFF",
                    fontFamily: "Poppins",
                    fontSize: "18px",
                    fontWeight: "Bold",
                    marginTop: "20px",
                  }}
                >
                  Can I track my order in real-time?
                </Typography>
                <Typography
                  sx={{
                    color: "#FFFFFF",
                    fontFamily: "Poppins",
                    fontSize: "18px",
                    fontWeight: "Bold",
                    marginTop: "20px",
                  }}
                >
                  Are there any special discounts or <br /> promotions
                  available?
                </Typography>
                <Typography
                  sx={{
                    color: "#FFFFFF",
                    fontFamily: "Poppins",
                    fontSize: "18px",
                    fontWeight: "Bold",
                    marginTop: "20px",
                  }}
                >
                  Is Order.UK available in my area?
                </Typography>
              </Stack>
              <Divider
                orientation="vertical"
                sx={{
                  bgcolor: "#FFFFFF",
                  marginLeft: "30px",
                  marginRight: "30px",
                  height: "526px",
                  width: "1px",
                }}
                flexItem
              />
              <Stack direction={"column"} sx={{ marginLeft: "35px" }}>
                <Stack
                  direction={"row"}
                  sx={{ marginTop: "50px", gap: "15px" }}
                >
                  <Stack
                    direction={"column"}
                    sx={{
                      height: "285px",
                      width: "238px",
                      bgcolor: "#D9D9D9",
                      borderRadius: "12px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: "5px",
                    }}
                  >
                    <Typography
                      sx={{
                        color: "#03081F",
                        fontFamily: "Poppins",
                        fontSize: "18px",
                        fontWeight: "Bold",
                        marginTop: "20px",
                      }}
                    >
                      Place an Order!
                    </Typography>
                    <Image
                      width={128}
                      height={128}
                      src={"/images/order-food 1.png"}
                      alt="..."
                    />
                    <Typography
                      sx={{
                        color: "#000000",
                        fontFamily: "Poppins",
                        fontSize: "16px",
                        fontWeight: "Medium",
                        textAlign: "center",
                      }}
                    >
                      Place order through our <br /> website or Mobile app
                    </Typography>
                  </Stack>
                  <Stack
                    direction={"column"}
                    sx={{
                      height: "285px",
                      width: "238px",
                      bgcolor: "#D9D9D9",
                      borderRadius: "12px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: "5px",
                    }}
                  >
                    <Typography
                      sx={{
                        color: "#03081F",
                        fontFamily: "Poppins",
                        fontSize: "18px",
                        fontWeight: "Bold",
                        marginTop: "20px",
                      }}
                    >
                      Track Your Order
                    </Typography>
                    <Image
                      width={128}
                      height={128}
                      src={"/images/food 1.png"}
                      alt="..."
                    />
                    <Typography
                      sx={{
                        color: "#000000",
                        fontFamily: "Poppins",
                        fontSize: "16px",
                        fontWeight: "Medium",
                        textAlign: "center",
                      }}
                    >
                      Your can track your order <br /> status with delivery time
                    </Typography>
                  </Stack>
                  <Stack
                    direction={"column"}
                    sx={{
                      height: "285px",
                      width: "238px",
                      bgcolor: "#D9D9D9",
                      borderRadius: "12px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: "5px",
                    }}
                  >
                    <Typography
                      sx={{
                        color: "#03081F",
                        fontFamily: "Poppins",
                        fontSize: "18px",
                        fontWeight: "Bold",
                        marginTop: "20px",
                      }}
                    >
                      Get Your Order !
                    </Typography>
                    <Image
                      width={128}
                      height={128}
                      src={"/images/order 1.png"}
                      alt="..."
                    />
                    <Typography
                      sx={{
                        color: "#000000",
                        fontFamily: "Poppins",
                        fontSize: "16px",
                        fontWeight: "Medium",
                        textAlign: "center",
                      }}
                    >
                      Receive your order at a <br /> lighting fast speed!
                    </Typography>
                  </Stack>
                </Stack>
                <Typography
                  sx={{
                    color: "#FFFFFF",
                    fontFamily: "Poppins",
                    fontSize: "16px",
                    textAlign: "center",
                    marginTop: "30px",
                  }}
                >
                  Order.UK simplifies the food ordering process. Browse through
                  our diverse menu,
                  <br /> select your favorite dishes, and proceed to checkout.
                  Your delicious meal will be ,<br /> on its way to your
                  doorstep in no time!
                </Typography>
              </Stack>
            </Stack>
          </Box>
        </Stack>
      </Box>
    </Box>
  );
};

export default Dashboard;
