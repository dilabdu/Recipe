import { createContext, useState, useReducer, useEffect } from "react";

export const GlobalContext = createContext(); // object return qiladi {Provider, Consumer}

const changeState = (state, action) => {
  const { type, payload } = action;

  switch (type) {
    case "login":
      return { ...state, user: payload };
    case "logout":
      return { ...state, user: null };
    case "authReady":
      return { ...state, authReady: true };
    default:
      return state;
  }
};

export const GlobalContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(changeState, {
    user: false,
    authReady: false,
  });

  useEffect(() => {
    dispatch({
      type: "",
      payload: "",
    });
  }, []);

  let _authReady = () => {
    setUser((prev) => {
      return { ...prev, authReady: true };
    });
  };

  return (
    <GlobalContext.Provider value={{ ...state, dispatch }}>
      {children}
    </GlobalContext.Provider>
  );
};
