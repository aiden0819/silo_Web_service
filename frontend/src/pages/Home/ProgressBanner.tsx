import { Row, Card } from "../../components/CardLayout";
import { MainButton } from "../../components/Buttons";
import ColorStar from "../../assets/images/home_image/cstar_circle.png";
import whiteStar from "../../assets/images/home_image/star_circle.png";
import badgeImg from "../../assets/images/home_image/badge.png";

export default function ProgressBanner() {
  return (
    <Row>
      <Card height={180} className="p-0 overflow-hidden">
        <div
          className="relative h-full w-full rounded-xl"
          style={{
            background: "linear-gradient(180deg, #489EFF 0%, #C4E0FF 60%, #5FC739 100%)",
          }}
        >
          <div className="absolute bottom-2.5 left-8 md:left-14">
            <MainButton
              className="h-[40px] px-3 rounded-xl text-sm text-white hover:translate-y-[3px]"
              style={{ backgroundColor: "#0077FF", boxShadow: "0 6px 0 #2b6ad4" }}
            >
              시작하기
            </MainButton>
          </div>

          <div className="absolute inset-x-0 bottom-9 flex items-center justify-between px-12">
            <img src={ColorStar} alt="star" className="w-[120px] h-[120px] object-contain" />
            <img src={whiteStar} alt="star" className="w-[120px] h-[120px] object-contain" />
            <img src={whiteStar} alt="star" className="w-[120px] h-[120px] object-contain" />
            <img src={whiteStar} alt="star" className="w-[120px] h-[120px] object-contain" />
            <img src={whiteStar} alt="star" className="w-[120px] h-[120px] object-contain" />
            <img src={badgeImg} alt="badge" className="w-[107px] h-[107px] object-contain" />
          </div>
        </div>
      </Card>
    </Row>
  );
}


