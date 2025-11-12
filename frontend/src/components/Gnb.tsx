// src/components/Gnb.tsx
import { NavLink } from "react-router-dom";
import homeIcon from "../assets/images/gnb_image/home.png";
import withIcon from "../assets/images/gnb_image/with.png";
import aloneIcon from "../assets/images/gnb_image/alone.png";
import dashboardIcon from "../assets/images/gnb_image/dashboard.png";
import profileIcon from "../assets/images/gnb_image/profile.png";
import Logo from "../assets/Logo.svg";

export default function Gnb() {
  return (
    <aside className="w-[15%] h-screen sticky top-0 flex flex-col justify-between p-4 bg-white border-r border-gray-200">
      <div>
        <img src={Logo} alt="하루말한걸음" className="h-20 inline-block" />
        <hr className="border-gray-200 my-4" />
        <nav className="flex flex-col gap-2 mt-2">
          <Item to="/home" label="홈" icon={homeIcon} />
          <Item to="/meeting" label="같이하기" icon={withIcon} />
          <Item to="/solo" label="혼자하기" icon={aloneIcon} />
          <Item to="/dashboard" label="대시보드" icon={dashboardIcon} />
        </nav>
      </div>

      <NavLink to="/profile" className="no-underline text-inherit">
        <div className="flex items-center gap-2 font-semibold text-[15px] py-2 px-2.5 rounded-full bg-[#eaeaea]">
          <img
            src={profileIcon}
            alt="프로필"
            className="w-[18px] h-[18px] object-contain"
          />
          <span>홍길동 님</span>
        </div>
      </NavLink>
    </aside>
  );
}

interface ItemProps {
  to: string;
  label: string;
  icon: string;
}

function Item({ to, label, icon }: ItemProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `block py-2.5 px-3 rounded-xl no-underline transition-colors duration-150 font-extrabold text-[#111] ${
          isActive
            ? "border-l-[3px] border-blue-600 bg-slate-50"
            : "border-l-[3px] border-transparent bg-transparent"
        }`
      }
    >
      <span className="inline-flex items-center gap-2.5">
        {icon && (
          <img src={icon} alt="" className="w-[22px] h-[22px] object-contain" />
        )}
        <span>{label}</span>
      </span>
    </NavLink>
  );
}
