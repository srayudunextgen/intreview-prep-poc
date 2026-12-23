import { useEffect, useState } from "react";
import { readCollege } from "./store.js";

export default function useCollege() {
  const [college, setCollege] = useState(readCollege);

  useEffect(() => {
    function sync() {
      setCollege(readCollege());
    }
    window.addEventListener("stillroom-college", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("stillroom-college", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return college;
}
