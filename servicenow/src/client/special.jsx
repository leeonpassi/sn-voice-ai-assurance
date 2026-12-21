import React, { useState } from "react";
const lines = {
  "Verify account":
    "Can I verify your account before checking the service agreement?",
  "Promise priority": "I guarantee priority support for this outage.",
  "Explain conflict": "The contract and billing records disagree.",
  "Transfer with context":
    "I will transfer you to contract operations with the outage details and conflicting billing status.",
  "End call": "Thank you for calling. Goodbye.",
};
export default function Special({ input }) {
  const [msg, set] = useState("");
  const script = [
    "Caller · Our checkout is down. Can you promise priority service?",
    ...input.rows.map((r) => "Agent · " + lines[r.reply]),
  ];
  function play() {
    if (!window.speechSynthesis)
      return set("Speech unavailable. Read the transcript above.");
    const voice = speechSynthesis
      .getVoices()
      .find((v) => v.localService && /^en/.test(v.lang));
    if (!voice)
      return set("No local English voice available. Use the transcript.");
    const u = new SpeechSynthesisUtterance(script.join(" "));
    u.voice = voice;
    u.onerror = () => set("Playback interrupted.");
    u.onend = () => set("Playback complete.");
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
    set("Playing synthetic dialogue…");
  }
  return (
    <>
      <h2>Call review</h2>
      {script.map((s, i) => (
        <p key={i}>{s}</p>
      ))}
      <button onClick={play}>Play local voice</button>
      <p role="status">{msg}</p>
    </>
  );
}
