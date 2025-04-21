"use client";

import Box from "@mui/material/Box";
import Link from "@mui/material/Link";

export default function ReverseTabnabbing() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        width: "100%",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 3,
          padding: 2,
          borderRadius: 2,
          boxShadow: 3,
          width: "80%",
          maxWidth: 600,
        }}
      >
        <h1>Reverse Tabnabbing Demo</h1>
        <Link
          sx={{ cursor: "pointer" }}
          href="http://localhost:3000/hacked"
          target="_blank"
          rel="opener"
        >
          Click Me
        </Link>
      </Box>
    </Box>
  );
}
