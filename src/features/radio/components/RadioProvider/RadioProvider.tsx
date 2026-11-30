import { useCallback, useEffect, useRef, useState } from "react";
import { RadioContext } from "@/features/radio/context/RadioContext";
import type { ReactNode } from "react";
import type { RadioStatus } from "@/features/radio/context/RadioContext";

const STATION_NAME = "Ibiza Global Radio";
const STREAM_URL =
  "https://listenssl.ibizaglobalradio.com:8024/ibizaglobalradio.mp3";
const LOADING_TIMEOUT_MS = 10_000;

function disconnect(audio: HTMLAudioElement) {
  audio.pause();
  audio.removeAttribute("src");
  audio.load();
}

type RadioProviderProps = { children: ReactNode };

export function RadioProvider({ children }: RadioProviderProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const hasPlayedRef = useRef(false);
  const [status, setStatus] = useState<RadioStatus>("idle");

  useEffect(() => {
    const audio = audioRef.current;

    return () => {
      if (audio) {
        disconnect(audio);
      }
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (status !== "loading" || hasPlayedRef.current || !audio) {
      return;
    }

    const timer = setTimeout(() => {
      disconnect(audio);
      setStatus("error");
    }, LOADING_TIMEOUT_MS);

    return () => clearTimeout(timer);
  }, [status]);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    hasPlayedRef.current = false;
    audio.src = STREAM_URL;
    setStatus("loading");
    audio.play().catch((err: unknown) => {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
      console.error(err);
      disconnect(audio);
      setStatus("error");
    });
  }, []);

  const stop = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    disconnect(audio);
    setStatus("idle");
  }, []);

  useEffect(() => {
    if (!("mediaSession" in navigator)) {
      return;
    }

    const session = navigator.mediaSession;
    session.metadata = new MediaMetadata({
      title: STATION_NAME,
      artist: "Live radio",
    });
    session.setActionHandler("play", play);
    session.setActionHandler("pause", stop);

    return () => {
      session.metadata = null;
      session.setActionHandler("play", null);
      session.setActionHandler("pause", null);
    };
  }, [play, stop]);

  function handlePlaying() {
    hasPlayedRef.current = true;
    setStatus("playing");
  }

  function handleWaiting() {
    setStatus("loading");
  }

  function handleError() {
    const audio = audioRef.current;
    if (!audio?.getAttribute("src")) {
      return;
    }

    console.error(audio.error);
    disconnect(audio);
    setStatus("error");
  }

  function handleEnded() {
    const audio = audioRef.current;
    if (!audio?.getAttribute("src")) {
      return;
    }

    disconnect(audio);
    setStatus("error");
  }

  function handleOutsideStop() {
    if (!audioRef.current?.getAttribute("src")) {
      return;
    }

    stop();
  }

  return (
    <RadioContext.Provider
      value={{ stationName: STATION_NAME, status, play, stop }}
    >
      {children}
      <audio
        ref={audioRef}
        preload="none"
        onPlaying={handlePlaying}
        onWaiting={handleWaiting}
        onError={handleError}
        onPause={handleOutsideStop}
        onEnded={handleEnded}
      />
    </RadioContext.Provider>
  );
}
