import { PageShell, Row, Card } from "../../components/CardLayout";
import PageHeader from "../../components/PageHeader";
import { useNavigate } from "react-router-dom";

export default function SinglePlan() {
  const navigate = useNavigate();

  const handleCardClick = (gyoanType: string) => {
    navigate(`/single_plan/practice/${gyoanType}`);
  };

  return (
    <PageShell>
      <PageHeader
        title="혼자하기"
        description="새로 고쳐야지 지난 훈련의 훈련에서 교안을 고칠 수 있습니다."
      />

      {/* 혼자 훈련하기 섹션 */}
      <div className="mb-6">
        <h3 className="text-xl font-extrabold mb-4 text-gray-900">혼자 훈련하기</h3>
        <Row columns="1fr 1fr 1fr" gap={16}>
          <Card 
            height={180} 
            className="flex flex-col items-center justify-center cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => handleCardClick("그림보고이름")}
          >
            <div className="w-full h-24 bg-gray-200 rounded-lg mb-3"></div>
            <p className="text-center font-bold text-gray-900">
              이미지 보고 이름 말하기
            </p>
          </Card>
          <Card 
            height={180} 
            className="flex flex-col items-center justify-center cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => handleCardClick("같은글자")}
          >
            <div className="w-full h-24 bg-gray-200 rounded-lg mb-3"></div>
            <p className="text-center font-bold text-gray-900">
              문장 빈칸 채우기
            </p>
          </Card>
          <Card 
            height={180} 
            className="flex flex-col items-center justify-center cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => handleCardClick("글씨따라쓰기")}
          >
            <div className="w-full h-24 bg-gray-200 rounded-lg mb-3"></div>
            <p className="text-center font-bold text-gray-900">
              예/아니오 고르기
            </p>
          </Card>
        </Row>
        <Row columns="1fr 1fr 1fr" gap={16}>
          <Card 
            height={180} 
            className="flex flex-col items-center justify-center cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => handleCardClick("그림보고문장")}
          >
            <div className="w-full h-24 bg-gray-200 rounded-lg mb-3"></div>
            <p className="text-center font-bold text-gray-900">
              이미지 보고 문장 말하기
            </p>
          </Card>
          <Card 
            height={180} 
            className="flex flex-col items-center justify-center cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => handleCardClick("동작이해하기")}
          >
            <div className="w-full h-24 bg-gray-200 rounded-lg mb-3"></div>
            <p className="text-center font-bold text-gray-900">
              단어 발음 표현하기 
            </p>
          </Card>
        </Row>
      </div>

      {/* 지난 훈련 교안 섹션 */}
      <div>
        <h3 className="text-xl font-extrabold mb-4 text-gray-900">지난 훈련 교안</h3>
        <Row columns="1fr 1fr 1fr" gap={16}>
          <Card height={180} className="flex flex-col items-center justify-center cursor-pointer hover:shadow-md transition-shadow">
            <div className="w-full h-24 bg-gray-200 rounded-lg mb-3"></div>
            <p className="text-center font-bold text-gray-900">
              이미지 보고 이름 말하기
            </p>
          </Card>
          <Card height={180} className="flex flex-col items-center justify-center cursor-pointer hover:shadow-md transition-shadow">
            <div className="w-full h-24 bg-gray-200 rounded-lg mb-3"></div>
            <p className="text-center font-bold text-gray-900">
              문장 빈칸 채우기
            </p>
          </Card>
          <Card height={180} className="flex flex-col items-center justify-center cursor-pointer hover:shadow-md transition-shadow">
            <div className="w-full h-24 bg-gray-200 rounded-lg mb-3"></div>
            <p className="text-center font-bold text-gray-900">
              예/아니오 고르기
            </p>
          </Card>
        </Row>
        <Row columns="1fr 1fr 1fr" gap={16}>
          <Card height={180} className="flex flex-col items-center justify-center cursor-pointer hover:shadow-md transition-shadow">
            <div className="w-full h-24 bg-gray-200 rounded-lg mb-3"></div>
            <p className="text-center font-bold text-gray-900">
              이미지 보고 문장 말하기
            </p>
          </Card>
          <Card height={180} className="flex flex-col items-center justify-center cursor-pointer hover:shadow-md transition-shadow">
            <div className="w-full h-24 bg-gray-200 rounded-lg mb-3"></div>
            <p className="text-center font-bold text-gray-900">
              단어 발음 표현하기
            </p>
          </Card>
        </Row>
      </div>
    </PageShell>
  );
}

