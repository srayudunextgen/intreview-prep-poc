export function speak(text) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 0.96;
  window.speechSynthesis.speak(utter);
}

export function stopSpeak() {
  window.speechSynthesis?.cancel();
}

export function createRecognizer({ onText, onEnd }) {
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Speech) return null;
  const rec = new Speech();
  rec.lang = "en-IN";
  rec.continuous = true;
  rec.interimResults = true;
  rec.onresult = (event) => {
    let text = "";
    for (let i = 0; i < event.results.length; i += 1) {
      text += event.results[i][0].transcript;
    }
    onText(text.trim());
  };
  rec.onend = () => onEnd?.();
  return rec;
}

export async function openMedia({ video }) {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error("This browser cannot open the camera or microphone.");
  }
  return navigator.mediaDevices.getUserMedia({
    audio: true,
    video: video ? { facingMode: "user" } : false,
  });
}

export function stopStream(stream) {
  stream?.getTracks().forEach((track) => track.stop());
}
