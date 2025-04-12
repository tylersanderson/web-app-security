"use client";
import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { useSearchParams } from "next/navigation";

export default function Email() {
  const searchParams = useSearchParams();
  const searchValue = searchParams.get("email");
  const [userInput, setUserInput] = useState(searchValue || "");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUserInput(event.target.value);
  };

  const handleSubmit = (event?: React.FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    setSubmitted(true);
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        width: "100%",
      }}
      noValidate
      autoComplete="off"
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
        <h1>Change Email</h1>
        <TextField
          disabled={submitted}
          label="Email"
          variant="filled"
          value={userInput}
          onChange={handleChange}
          fullWidth
          sx={{
            backgroundColor: "white",
            borderRadius: 1,
            input: { color: "black" },
          }}
          InputLabelProps={{
            style: { color: "gray" },
          }}
        />
        <Button
          onClick={() => handleSubmit()}
          color={submitted ? "success" : "primary"}
          variant="contained"
        >
          {submitted ? "Submitted!" : "Submit"}
        </Button>
      </Box>
    </Box>
  );
}
