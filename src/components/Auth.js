"use client";
import { useState } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  getAuth,
  updateProfile,
} from "firebase/auth";
import { Button, TextField, Box, Typography } from "@mui/material";
import { auth, db } from "@/configs/firebase";
import { useRouter } from "next/navigation";
import { doc, setDoc } from "firebase/firestore";

const Auth = () => {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSignIn, setIsSignIn] = useState(false);
  const [isload, setIsload] = useState(false);
  const auth = getAuth();
  const router = useRouter();
  const handleClick = () => {
    setError("");
    setIsload(true);
    isSignIn ? handleSignIn() : handleSignUp();
  };

  const handleSignIn = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/");
    } catch (err) {
      console.log(err);

      setError(err.message);
    } finally {
      setIsload(false);
    }
  };

  const handleSignUp = async () => {
    try {
      const { user } = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      await updateProfile(user, { displayName: userName });

      await setDoc(doc(db, "users", user.uid), {
        id: user.uid,
        email: user.email,
        displayName: userName,
        subs: [],
      });
      await handleSignIn();
    } catch (err) {
      console.log(err);
      setError(err.message);
    } finally {
      setIsload(false);
    }
  };

  return (
    <div className="flex justify-center items-center flex-col h-screen bg-sky-50">
      <Box sx={{ maxWidth: 400, textAlign: "center" }}>
        <Typography variant="h4" mb={2} className="text-black">
          {isSignIn ? "Войти" : "Регистрация"}
        </Typography>
        <TextField
          className="!border-white !text-white"
          label="Email"
          fullWidth
          value={email}
          color="white"
          onChange={(e) => setEmail(e.target.value)}
          sx={{ my: 2, borderColor: "white", color: "white" }}
        />
        {!isSignIn && (
          <TextField
            label="UserName"
            fullWidth
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            sx={{ my: 2 }}
          />
        )}

        <TextField
          label="Пароль"
          type="password"
          fullWidth
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          sx={{ my: 2 }}
        />
        {error && <Typography color="error">{error}</Typography>}
        <Button
          variant="contained"
          onClick={handleClick}
          fullWidth
          sx={{ py: 1 }}
          loading={isload}
        >
          {isSignIn ? "Войти" : "Регистрация"}
        </Button>
      </Box>
      <Typography
        variant="button"
        sx={{
          textTransform: "initial",
          mt: 1,
          cursor: "pointer",
          textDecoration: "underline",
          color: "black",
        }}
        onClick={() => setIsSignIn(!isSignIn)}
      >
        {isSignIn
          ? "У вас нет аккаунт? Регистрация"
          : "У вас есть аккаунт? Войти"}
      </Typography>
    </div>
  );
};

export default Auth;
