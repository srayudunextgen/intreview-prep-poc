import { Link } from "react-router-dom";
import { BRAND } from "../brand.js";

export default function Logo({ to = "/landing", compact = false }) {
  return (
    <Link className={`logo${compact ? " logo--compact" : ""}`} to={to} aria-label={`${BRAND.name} home`}>
      <img src={BRAND.mark} alt="" width="4608" height="1965" />
    </Link>
  );
}
