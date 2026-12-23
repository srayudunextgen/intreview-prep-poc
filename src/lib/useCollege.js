import { useEffect, useState } from "react";
import { readCollege } from "./store.js";

export default function useCollege() {
  const [college, setCollege] = useState(readCollege);

  useEffect(() => {
    function sync() {
      setCollege(readCollege());
    }
    window.addEventListener("preppilot-college", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("preppilot-college", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return college;
}
