import { useState } from "react";
import { api } from "../../lib/api.js";
import { useToast } from "../../hooks/useToast.js";
import { btnDanger } from "../../lib/styles.js";
import ConfirmDialog from "../ui/ConfirmDialog.jsx";
import { SettingRow, SettingsCard } from "./SettingsCard.jsx";

// Stops the Nijugen server from the browser; afterwards the page says so, since nothing else will answer
export default function QuitSettings() {
  const toast = useToast();
  const [asking, setAsking] = useState(false);
  const [stopped, setStopped] = useState(false);

  const quit = () => api("/quit", { method: "POST" }).then(() => setStopped(true)).catch((err) => toast(err.message, "error"));

  if (stopped) {
    return (
      <div className="fixed inset-0 z-50 grid place-items-center bg-bg p-6 text-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Nijugen has stopped</h1>
          <p className="mt-2 text-muted">You can close this tab. Open Nijugen again to start it.</p>
        </div>
      </div>
    );
  }

  return (
    <SettingsCard title="Stop Nijugen" description="Turn the site off when you're done.">
      <SettingRow title="Quit Nijugen" description="Stops the site on this computer. Closing the black window does the same.">
        <button onClick={() => setAsking(true)} className={btnDanger}>Quit</button>
      </SettingRow>
      {asking && (
        <ConfirmDialog
          title="Quit Nijugen?"
          message="The site will stop and this page will no longer work until you start it again."
          confirmLabel="Quit"
          danger
          onConfirm={quit}
          onClose={() => setAsking(false)}
        />
      )}
    </SettingsCard>
  );
}
