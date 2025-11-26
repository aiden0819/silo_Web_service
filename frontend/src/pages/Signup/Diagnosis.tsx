import { useState, type CSSProperties, type ChangeEvent } from "react";
import greetGif from "/greet1.gif";
import { MainButton, SecondaryButton } from "../../components/Buttons";

interface Answers {
  hasBrainInjury: boolean | null;
  diseaseName: string;
  onsetTime: string;
  goals: Set<string>;
}

export default function Diagnosis() {
  const [step, setStep] = useState<number>(0); // 0..3
  const total = 4;

  const [answers, setAnswers] = useState<Answers>({
    hasBrainInjury: null, // true | false
    diseaseName: "",
    onsetTime: "",
    goals: new Set(),
  });

  const toggleGoal = (key: string) => {
    setAnswers((a) => {
      const goals = new Set(Array.from(a.goals));
      if (goals.has(key)) goals.delete(key);
      else goals.add(key);
      return { ...a, goals };
    });
  };

  const next = () => setStep((s) => Math.min(s + 1, total - 1));
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  return (
    <section style={S.wrap}>
      <div style={S.grid}>
        <div style={S.colImg}>
          <img src={greetGif} alt="캐릭터" style={S.img} />
        </div>
        <div style={S.colContent}>
          {step === 0 && (
            <div>
              <p style={S.lead}>
                <b>재활 단계를</b> 설정해드리기 위해 몇 가지 질문을
                드리겠습니다.
              </p>
              <div style={S.block}>
                <div style={S.q}>뇌 손상 경험이 있으신가요?</div>
                <div style={S.inlineGap}>
                  <label style={S.radioLabel}>
                    <input
                      type="radio"
                      name="injury"
                      checked={answers.hasBrainInjury === true}
                      onChange={() =>
                        setAnswers((a) => ({ ...a, hasBrainInjury: true }))
                      }
                    />{" "}
                    네
                  </label>
                  <label style={S.radioLabel}>
                    <input
                      type="radio"
                      name="injury"
                      checked={answers.hasBrainInjury === false}
                      onChange={() =>
                        setAnswers((a) => ({ ...a, hasBrainInjury: false }))
                      }
                    />{" "}
                    아니요
                  </label>
                </div>
                <div style={{ marginTop: 14 }}>
                  <MainButton
                    onClick={next}
                    style={{ alignSelf: "flex-start", minWidth: 260 }}
                  >
                    다음
                  </MainButton>
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <div style={S.q}>병명을 알려주세요.</div>
              <input
                style={S.input}
                placeholder="전신성어병, 베르니케 실어증, 모야모야병, 파킨슨병 등"
                value={answers.diseaseName}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setAnswers((a) => ({ ...a, diseaseName: e.target.value }))
                }
              />
            </div>
          )}

          {step === 2 && (
            <div>
              <div style={S.q}>최근 발병 시기를 알려주세요.</div>
              <input
                style={S.input}
                placeholder="1년 전"
                value={answers.onsetTime}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setAnswers((a) => ({ ...a, onsetTime: e.target.value }))
                }
              />
            </div>
          )}

          {step === 3 && (
            <div>
              <div style={S.q}>기대하는 언어 재활 목표를 알려주세요.</div>
              <div style={S.colList}>
                {[
                  [
                    "basic",
                    "기본적인 의사소통 회복(인사, 가족 소개 등 간단한 정보 전달)",
                  ],
                  ["daily", "일상 대화 능력 향상(낯선 사람과 간단한 대화)"],
                  [
                    "task",
                    "독립적인 일상 생활과 업무 관리(간단한 업무 수행, 일상 문제 해결)",
                  ],
                  [
                    "lead",
                    "복잡한 업무와 리더 역할(팀 관리, 프로젝트 주도, 회의 및 강연 진행)",
                  ],
                ].map(([k, label]) => (
                  <label key={k} style={S.checkRow}>
                    <input
                      type="checkbox"
                      checked={answers.goals.has(k)}
                      onChange={() => toggleGoal(k)}
                    />{" "}
                    {label}
                  </label>
                ))}
              </div>
            </div>
          )}

          {step > 0 && (
            <div style={S.actions}>
              <SecondaryButton onClick={prev}>이전</SecondaryButton>
              <MainButton onClick={next}>
                {step === total - 1 ? "완료" : "다음"}
              </MainButton>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

const S: Record<string, CSSProperties> = {
  wrap: {
    maxWidth: 1120,
    margin: "0 auto",
    padding: "20px 20px 72px",
    minHeight: "100vh",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "420px 1fr",
    gap: 24,
    alignItems: "center",
  },
  colImg: { display: "flex", justifyContent: "center" },
  img: { width: 320, height: "auto", objectFit: "contain" },
  colContent: {},
  lead: { marginBottom: 22, fontSize: 22 },
  block: { marginTop: 10 },
  q: { fontWeight: 800, marginBottom: 10, fontSize: 18 },
  inlineGap: { display: "flex", alignItems: "center", gap: 20, fontSize: 16 },
  radioLabel: { display: "inline-flex", alignItems: "center", gap: 8 },
  input: {
    width: "100%",
    height: 44,
    padding: "0 12px",
    border: "1px solid #e5e7eb",
    borderRadius: 8,
    fontSize: 15,
  },
  colList: { display: "grid", gap: 12, fontSize: 15 },
  checkRow: { display: "flex", alignItems: "center", gap: 10 },
  actions: { display: "flex", gap: 12, marginTop: 20 },
};
