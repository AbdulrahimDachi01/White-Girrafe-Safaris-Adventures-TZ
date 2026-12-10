import React, { useEffect, useState } from "react";
import "../styles/install.css";

export default function OfflineNotice() {
  const [offline, setOffline] = useState(!navigator.onLine);
  useEffect(() => {
    const on = () => setOffline(false);
    const off = () => setOffline(true);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, []);
  if (!offline) return null;
  return (
    <div className="wg-offline" role="status" aria-live="polite">
      <strong>You are offline.</strong>
      <span>Pages you have already opened are still available. To book, reconnect and WhatsApp us on +255 693 067 599 or email whitegirraffesafaris@gmail.com.</span>
    </div>
  );
}
