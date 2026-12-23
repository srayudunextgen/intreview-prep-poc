import { Link } from "react-router-dom";
import { BRAND } from "../brand.js";

export default function Logo({ to = "/landing", compact = false }) {
  return (
    <Link className={`logo${compact ? " logo--compact" : ""}`} to={to} aria-label={`${BRAND.name} home`}>
      <img src={BRAND.mark} alt="" width="32" height="32" />
      <span>{BRAND.name}</span>
    </Link>
  );
}
