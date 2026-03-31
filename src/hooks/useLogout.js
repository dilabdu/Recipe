import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";
import { toast } from "sonner";
import { useGlobalContext } from "./useGlobalContext";

export function useLogout() {
  const { dispatch } = useGlobalContext();
  const [isPending, setIsPending] = useState(false);
  const _logout = async () => {
    try {
      setIsPending(true);
      await signOut(auth);
      toast.success("Logout successful");
      dispatch({ type: "logout" });
    } catch {
      toast.error("Logout failed");
    } finally {
      setIsPending(false);
    }
  };
  return { isPending, _logout };
}
