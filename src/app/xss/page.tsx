"use client";
import { useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Switch from "@mui/material/Switch";
import FormControlLabel from "@mui/material/FormControlLabel";
import { useSearchParams } from "next/navigation";

export default function XSS() {
  const searchParams = useSearchParams();
  const searchValue = searchParams.get("search");
  const escapedValue = searchParams.get("escaped");
  const [userInput, setUserInput] = useState("");
  const [isEscaped, setIsEscaped] = useState(escapedValue === "true");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUserInput(event.target.value);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.location.href = `/xss?search=${userInput}&escaped=${isEscaped}`;
  };

  const handleToggle = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsEscaped(event.target.checked);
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
        <h1>XSS Demo</h1>
        <TextField
          label="Type something..."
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
        <FormControlLabel
          control={
            <Switch
              checked={isEscaped}
              onChange={handleToggle}
              color="primary"
              sx={{
                "& .MuiSwitch-switchBase": {
                  color: "gray",
                },
                "& .MuiSwitch-switchBase.Mui-checked": {
                  color: "white",
                },
                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                  backgroundColor: "white",
                },
                "& .MuiSwitch-track": {
                  backgroundColor: "gray",
                },
              }}
            />
          }
          label="Escaped"
        />
        {searchValue && (
          <Box
            sx={{
              padding: 2,
              borderRadius: 1,
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
            }}
          >
            <h2>Submitted Input:</h2>
            {isEscaped && <div>{searchValue}</div>}
            {!isEscaped && (
              <div
                dangerouslySetInnerHTML={{
                  __html: searchValue,
                }}
              />
            )}
          </Box>
        )}
      </Box>
    </Box>
  );
}
