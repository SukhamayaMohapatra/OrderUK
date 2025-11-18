import React from "react";
import Image from "next/image";
import { Box } from "@mui/material";
const Fotter = () => {
  return (
    <Box
      sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
    >
      <Image
        width={1900}
        height={444}
        src={"/images/Fotter.png"}
        alt="..."
        style={{ marginTop: "50px" }}
      />
    </Box>
  );
};

export default Fotter;
