import {
  doc,
  setDoc,
  collection,
  addDoc,
  deleteDoc,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase/config";
import { useState } from "react";
import { toast } from "sonner";

export const useFireStore = (collectionName) => {
  const [isPending, setIsPending] = useState(false);

  // delete document
  const deleteDocument = async (id) => {
    setIsPending(true);
    try {
      await deleteDoc(doc(db, collectionName, id));
      toast.success("Recipe deleted succesfully!");
    } catch (error) {
      console.log(error.message);
      toast.error("Failed to delete recipe. Please try again.");
    } finally {
      setIsPending(false);
    }
  };
  const updateDocument = async (id, data) => {
    const updatedDocument = doc(db, collectionName, id);
    await updateDoc(updatedDocument, data);
  };

  const addDocument = async (id = null, data) => {
    const newDocument = { ...data, createdTime: serverTimestamp() };
    if (id) {
      setIsPending(true);
      try {
        await setDoc(doc(db, collectionName, id), newDocument);
        toast.success("Recipe created succesfully!");
      } catch (error) {
        console.log(error.message);
        toast.error("Failed to create recipe. Please try again.");
      } finally {
        setIsPending(false);
      }
    } else {
      setIsPending(true);
      try {
        await addDoc(collection(db, collectionName), newDocument);
        toast.success("Recipe created succesfully!");
      } catch (error) {
        console.log(error.message);
        toast.error("Failed to create recipe. Please try again.");
      } finally {
        setIsPending(false);
      }
    }
  };

  return { deleteDocument, updateDocument, addDocument, isPending };
};
