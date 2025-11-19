import { MetaBar } from "../../components/CardLayout";
import coinImg from "../../assets/images/home_image/coin.png";
import jewelImg from "../../assets/images/home_image/jewel.png";
import badgeImg from "../../assets/images/home_image/badge.png";

export default function MetaInfoBar() {
  return (
    <MetaBar
      left={
        <div className="flex items-center gap-3">
          <span
            className="px-3 py-1 rounded-full text-sm font-extrabold"
            style={{ background: "#FF950040" }}
          >
            1주차
          </span>
          <h2 className="text-sm md:text-base font-extrabold text-gray-900 whitespace-nowrap">
            일상에서 볼 수 있는 사물들
          </h2>
        </div>
      }
      right={
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-1">
            <img src={coinImg} alt="coin" className="w-5 h-5 object-contain" />
            <span className="text-sm font-extrabold text-gray-900">1000</span>
          </div>
          <div className="flex items-center gap-1">
            <img
              src={jewelImg}
              alt="jewel"
              className="w-5 h-5 object-contain"
            />
            <span className="text-sm font-extrabold text-gray-900">1000</span>
          </div>
          <div className="flex items-center gap-1">
            <img
              src={badgeImg}
              alt="badge"
              className="w-5 h-5 object-contain"
            />
            <span className="text-sm font-extrabold text-gray-900">3</span>
          </div>
        </div>
      }
    />
  );
}


