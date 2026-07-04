import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import FastFood from "@mui/icons-material/FastFood";
import Button from "@mui/material/Button";
import { useState } from "react";
import Link from "@mui/material/Link";
import { Link as RouterLink } from "react-router-dom";
import { useOnlineStatus } from "../utils/useOnlineStatus";

export const Heading = () => {
  const isOnline = useOnlineStatus();
  console.log(isOnline);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const handleLogin = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar style={{ gap: "20px" }}>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <FastFood />
          </IconButton>
          <Link>Is Onlie:  { isOnline? '🟢' : '🔴' }</Link>
          <Link color="white" component={RouterLink} to="/" underline="none">
            Menu
          </Link>
           <Link color="white" component={RouterLink} to="/about" underline="none">
            About Us
          </Link>
          <Button
            color="inherit"
            style={{ marginLeft: "auto" }}
            onClick={handleLogin}
          >
            {isLoggedIn ? "Logout" : "Login"}
          </Button>
        </Toolbar>
      </AppBar>
    </Box>
  );
};
