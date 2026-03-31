import { useState } from "react";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import { auth } from "../firebase/config";

import { useGlobalContext } from "./useGlobalContext";

export const useLogin = () => {
  const { dispatch } = useGlobalContext();
  const [data, setData] = useState(null);
  const [isPending, setIsPending] = useState(false);

  const loginWithEmailandPassword = async (email, password) => {
    try {
      setIsPending(true);
      const req = await signInWithEmailAndPassword(auth, email, password);

      if (!req.user) {
        throw new Error("Could not complete login");
      }
      const user = req.user;
      console.log(user);
      dispatch({ type: "login", payload: user });
    } catch (error) {
      console.log(error.message);
    } finally {
      setIsPending(false);
    }
  };
  //  login with google account

  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();

    try {
      setIsPending(true);
      const req = await signInWithPopup(auth, provider);

      if (!req.user) {
        throw new Error("Could not complete registration");
      }
      const user = req.user;

      dispatch({ type: "login", payload: user });
    } catch (error) {
      console.log(error.message);
    } finally {
      setIsPending(false);
    }
  };

  return { data, isPending, loginWithEmailandPassword, loginWithGoogle };
};
