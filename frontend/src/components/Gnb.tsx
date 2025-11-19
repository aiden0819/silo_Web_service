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
    <aside className="w-[15%] min-w-[220px] h-screen sticky top-0 flex flex-col items-center justify-between p-4 bg-white border-r border-gray-200">
      <div className="w-full">
        <img src={Logo} alt="하루말한걸음" className="h-20 inline-block mb-5" />
        <nav className="flex flex-col gap-2 mt-2">
          <Item to="/home" label="홈" icon={homeIcon} />
          <Item to="/meeting" label="같이하기" icon={withIcon} />
          <Item to="/single_plan" label="혼자하기" icon={aloneIcon} />
          <Item to="/dashboard" label="대시보드" icon={dashboardIcon} />
        </nav>
      </div>

      <NavLink to="/profile" className="no-underline text-inherit w-full">
        <div className="flex items-center gap-2 font-semibold  py-2 px-2.5 rounded-xl bg-[#eaeaea] text-[20px]">
          <img
            src={profileIcon}
            alt="프로필"
            className="w-[25px] h-[25px] object-contain"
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
        `block w-full p-3 pt-2.75 pb-2 rounded-xl no-underline transition-colors duration-150 font-extrabold text-[#111] text-[20px] ${
          isActive
            ? "border-3 border-blue-600 bg-slate-50 text-blue-600"
            : "border-3 border-transparent bg-transparent"
        }`
      }
    >
      <span className="inline-flex items-center gap-2.5">
        {icon && (
          <img src={icon} alt="" className="w-[30px] h-[30px] object-contain" />
        )}
        <span>{label}</span>
      </span>
    </NavLink>
  );
}
