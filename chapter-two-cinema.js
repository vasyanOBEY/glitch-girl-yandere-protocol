// Staging is derived from the active line so it also works when a save is loaded.
export function chapterTwoCinema(state, frame) {
  if (!frame) return { shot: '', phone: '', intensity: 0, mood: '', phoneNoise: 0 };
  const { phase, lineIndex, ch2Choice, glitch } = state;
  const cut = { shot: '', phone: frame.view, intensity: 0, mood: '', phoneNoise: 0 };
  if (phase === 'ch2_arrival' || (phase === 'ch2_waiting' && lineIndex < 5)) cut.shot = 'waiting';
  if (phase === 'ch2_waiting' && lineIndex >= 5 && lineIndex < 7) cut.shot = 'phone';
  if (phase === 'ch2_message_anomaly') {
    cut.phone = 'thread';
    cut.phoneNoise = lineIndex < 2 ? .08 : lineIndex < 5 ? .24 : .43;
  }
  if (phase === 'ch2_phone_call') {
    cut.shot = 'call';
    cut.mood = lineIndex < 4 ? 'attentive' : lineIndex < 12 ? 'disappointed' : 'uneasy';
  }
  if (phase === 'ch2_disappointment') {
    if (lineIndex < 11) cut.shot = 'rejection';
    else cut.phoneNoise = lineIndex === 14 ? .85 : .28;
  }
  if (frame.view === 'null' || frame.view === 'preview') {
    cut.shot = 'null';
    const tension = phase === 'ch2_null_encounter' && lineIndex >= 22 ? .17 : 0;
    const stance = [.24, .49, .78][ch2Choice] ?? .41;
    cut.intensity = Math.min(1, stance + tension + Math.max(0, Math.min(100, Number(glitch) || 0)) * .0025);
  }
  if (phase === 'ch2_memory_anomaly' && lineIndex >= 14) {
    cut.shot = 'guarded';
    cut.intensity = Math.max(.09, .29 - (lineIndex - 14) * .05);
  }
  return cut;
}

// Keep the existing rain stream in place and crossfade into its filtered signal.
export function createRainPerspective(audio) {
  let context, dry, distant;
  let lastPerspective = false;
  return isDistant => {
    if (isDistant && !context && window.AudioContext) {
      try {
        context = new window.AudioContext();
        const directGain = context.createGain();
        const filteredGain = context.createGain();
        const lowpass = context.createBiquadFilter();
        lowpass.type = 'lowpass';
        lowpass.frequency.value = 570;
        lowpass.Q.value = .6;
        directGain.gain.value = 1;
        filteredGain.gain.value = 0;
        const source = context.createMediaElementSource(audio);
        source.connect(directGain).connect(context.destination);
        source.connect(lowpass).connect(filteredGain).connect(context.destination);
        dry = directGain;
        distant = filteredGain;
      } catch {
        return false;
      }
    }
    if (!dry || !distant) return false;
    if (context.state === 'suspended') context.resume().catch(() => {});
    if (lastPerspective !== isDistant) {
      const now = context.currentTime;
      dry.gain.setTargetAtTime(isDistant ? 0 : 1, now, .24);
      distant.gain.setTargetAtTime(isDistant ? .48 : 0, now, .24);
      lastPerspective = isDistant;
    }
    return true;
  };
}
