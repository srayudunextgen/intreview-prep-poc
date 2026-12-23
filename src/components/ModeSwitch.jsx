import { NavLink } from "react-router-dom";

export default function ModeSwitch({ practiceTo, testTo }) {
  return (
    <div className="mode-switch" role="navigation" aria-label="Practice or test">
      <NavLink to={practiceTo} end className={({ isActive }) => (isActive ? "is-active" : undefined)}>
        Practice
      </NavLink>
      <NavLink to={testTo} className={({ isActive }) => (isActive ? "is-active" : undefined)}>
        Test
      </NavLink>
    </div>
  );
}
