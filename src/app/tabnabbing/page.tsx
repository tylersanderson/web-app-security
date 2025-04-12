"use client";

import Box from "@mui/material/Box";
import Link from "@mui/material/Link";

export default function Tabnabbing() {
  const handleTabnabbing = function () {
    // open new tab
    const windowObj = window.open("/legit");

    // after 5 minutes, change tab to hackers website
    setTimeout(() => {
      windowObj?.location.replace("/hacked");
    }, 5000);
  };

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
          maxWidth: 400,
        }}
      >
        <h1>Tabnabbing Demo</h1>
        <Link sx={{ cursor: "pointer" }} onClick={handleTabnabbing}>
          Click Me
        </Link>
      </Box>
    </Box>
  );
}
