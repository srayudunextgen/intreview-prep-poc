import Sitting from "./Sitting.jsx";

export default function Practice({ type, title, mode = "practice" }) {
  return <Sitting type={type} title={title} mode={mode} />;
}
