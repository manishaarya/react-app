import { useEffect, useState } from "react";
export const useOnlineStatus = () => {
  const [isOnline, setIsOnline] = useState(true);
  useEffect(() => {
    window.addEventListener("offline", () => {
      console.log("Offline");
      setIsOnline(false);
    });
    window.addEventListener("online", () => {
      console.log("Online");
      setIsOnline(true);
    });
  }, []);
  return isOnline;
};
