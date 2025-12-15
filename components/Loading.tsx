import React, { useContext } from "react";
import "@/utils/styles/Loading.css";
import { AuthContext } from "@/contexts/authContext";
import { Messages } from "@/types/Messages";

const selectMessage = (
  messages: Messages,
  message: "user" | "transactions" | "bills" | "categories" | "banks"
) => {
  switch (message) {
    case "user":
      return "...";
    case "transactions":
      return " " + messages.other.transactions.toLowerCase() + "...";
    case "bills":
      return " " + messages.other.bills.toLowerCase() + "...";
    case "categories":
      return " " + messages.other.categories.toLowerCase() + "...";
    case "banks":
      return " " + messages.other.banks.toLowerCase() + "...";
  }
};

const Loading = () => {
  const authContext = useContext(AuthContext);
  if (!authContext) {
    throw new Error("AuthContext must be used within a AuthContextProvider");
  }
  const { messages, loadingState } = authContext;
  return (
    <div className="flex flex-col items-center justify-between gap-4">
      <div className="loading-container">
        <div className="loading-line"></div>
      </div>
      <p>
        {messages.loading.loading}
        {selectMessage(messages, loadingState)}
      </p>
    </div>
  );
};

export default Loading;
