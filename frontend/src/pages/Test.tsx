// src/pages/Test.tsx
import { useState, type CSSProperties } from "react";

interface Question {
  id: number;
  text: string;
  choices: string[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "일상생활 혹은 직장에서 상대방의 복잡한 지시나 설명을 잘 이해합니까?",
    choices: ["매우 그렇다", "약간 그렇다", "그렇지 않다"],
  },
  {
    id: 2,
    text: "질문 예시",
    choices: ["매우 그렇다", "약간 그렇다", "그렇지 않다"],
  },
  {
    id: 3,
    text: "질문 예시",
    choices: ["매우 그렇다", "약간 그렇다", "그렇지 않다"],
  },
  {
    id: 4,
    text: "질문 예시",
    choices: ["매우 그렇다", "약간 그렇다", "그렇지 않다"],
  },
  {
    id: 5,
    text: "질문 예시",
    choices: ["매우 그렇다", "약간 그렇다", "그렇지 않다"],
  },
];

export default function Test() {
  const [index, setIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, number>>({}); // { qid: choiceIndex }
  const q = QUESTIONS[index];
  const total = QUESTIONS.length;
  const selected = answers[q.id];

  const onSelect = (i: number) => setAnswers((a) => ({ ...a, [q.id]: i }));
  const next = () => {
    if (index < total - 1) setIndex(index + 1);
  };
  const prev = () => {
    if (index > 0) setIndex(index - 1);
  };

  return (
    <div style={S.wrap}>
      {/* Progress */}
      <div style={S.progressRow}>
        <div style={S.progressText}>
          {index + 1}/{total}
        </div>
        <div style={S.progressBarTrack}>
          <div
            style={{
              ...S.progressBarFill,
              width: `${((index + 1) / total) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Question */}
      <h1 style={S.title}>{q.text}</h1>

      {/* Choices */}
      <div style={S.choiceCol}>
        {q.choices.map((c, i) => (
          <button
            key={i}
            onClick={() => onSelect(i)}
            style={{
              ...S.choiceBtn,
              borderColor: selected === i ? "#2563eb" : "#e5e7eb",
              boxShadow:
                selected === i ? "0 0 0 2px rgba(37,99,235,.12)" : "none",
            }}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Actions */}
      <div style={S.actions}>
        <button
          style={{
            ...S.nextBtn,
            background: selected == null ? "#f3f4f6" : "#2563eb",
            color: selected == null ? "#9ca3af" : "#fff",
            cursor: selected == null ? "not-allowed" : "pointer",
          }}
          onClick={next}
          disabled={selected == null}
        >
          다음
        </button>

        <button style={S.prevBtn} onClick={prev}>
          이전
        </button>
      </div>
    </div>
  );
}

const S: Record<string, CSSProperties> = {
  wrap: { maxWidth: 580, margin: "0 auto" },
  progressRow: { marginBottom: 16 },
  progressText: { fontSize: 14, color: "#6b7280", marginBottom: 6 },
  progressBarTrack: { height: 4, background: "#e5e7eb", borderRadius: 999 },
  progressBarFill: { height: 4, background: "#2563eb", borderRadius: 999 },
  title: { fontSize: 20, fontWeight: 800, margin: "20px 0 24px" },
  choiceCol: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    marginTop: 8,
  },
  choiceBtn: {
    width: "100%",
    textAlign: "left",
    padding: "16px 20px",
    border: "2px solid #e5e7eb",
    borderRadius: 12,
    background: "#fff",
    fontSize: 16,
    fontWeight: 700,
  },
  actions: {
    display: "grid",
    gap: 16,
    gridTemplateColumns: "1fr",
    marginTop: 48,
  },
  nextBtn: {
    height: 46,
    borderRadius: 12,
    border: "none",
    fontSize: 18,
    fontWeight: 800,
  },
  prevBtn: {
    height: 46,
    borderRadius: 12,
    background: "#fff",
    border: "2px solid #2563eb",
    color: "#2563eb",
    fontSize: 18,
    fontWeight: 800,
  },
};
