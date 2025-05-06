"use client";
import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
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

  useEffect(() => {
    const cookies = document.cookie.split("; ").reduce((acc, cookie) => {
      const [key, value] = cookie.split("=");
      acc[key] = value;
      return acc;
    }, {} as Record<string, string>);

    if (!cookies["auth_token"]) {
      const token =
        "ayJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";
      document.cookie = `auth_token=${token}; path=/; secure; samesite=strict`;
      console.log("auth_token cookie created:", token);
    } else {
      console.log("auth_token cookie already exists:", cookies["auth_token"]);
    }
  }, []);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUserInput(event.target.value);
  };

  const handleSubmit = (event?: React.FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    window.location.href = `/xss?search=${userInput}&escaped=${isEscaped}`;
  };

  const handleClear = () => {
    setUserInput("");
    setIsEscaped(false);
    window.location.href = "/xss";
  };

  const handleEscapedToggle = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsEscaped(event.target.checked);
  };

  const alertPayload = `<script>alert('XSS');</script>`;
  const cookiePaylod = `<script>(function () {const cookies = document.cookie.split("; ").reduce((acc, cookie) => {const [key, value] = cookie.split("=");acc[key] = value;return acc;}, {});const authToken = cookies["auth_token"];alert(authToken);})();</script>`;
  const redirectPayload = `<script>(function () {window.location.href="/hacked";})();</script>`;

  const handlePayload = (payload: string) => {
    setUserInput(payload);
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
        <Box>
          <FormControlLabel
            control={
              <Switch
                checked={isEscaped}
                onChange={handleEscapedToggle}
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
            label="Encoded"
          />
        </Box>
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
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-around",
          alignItems: "center",
          gap: 3,
          padding: 2,
          borderRadius: 2,
          boxShadow: 3,
          width: "80%",
          maxWidth: 400,
        }}
      >
        <Button onClick={() => handlePayload(alertPayload)} variant="contained">
          Alert Payload
        </Button>
        <Button onClick={() => handlePayload(cookiePaylod)} variant="contained">
          Cookie Payload
        </Button>
        <Button
          onClick={() => handlePayload(redirectPayload)}
          variant="contained"
        >
          Redirect Payload
        </Button>
      </Box>
      <Box sx={{ display: "flex", gap: 3, padding: 2 }}>
        <Button onClick={() => handleSubmit()} variant="contained">
          Submit
        </Button>
        <Button onClick={handleClear} variant="contained">
          Clear
        </Button>
      </Box>
    </Box>
  );
}
