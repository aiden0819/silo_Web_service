// src/pages/Connect.tsx
import {
  useState,
  type CSSProperties,
  type ChangeEvent,
  type MouseEvent,
} from "react";

interface LookupResult {
  id: string;
  name: string;
  relation: string;
}

export default function Connect() {
  const [role, setRole] = useState<string>("보호자");
  const [targetId, setTargetId] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<LookupResult | null>(null);
  const [linked, setLinked] = useState<boolean>(false);

  const mockLookup = async (id: string) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);

    if (!id) return setResult(null);
    setResult({
      id,
      name: role === "보호자" ? "홍길동" : "김재활",
      relation: role,
    });
  };

  const approveLink = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    setLoading(false);
    setLinked(true);
  };

  // ✅ return은 반드시 함수 내부에서
  return (
    <div style={styles.wrap}>
      <h1 style={styles.pageTitle}>사용자 연결</h1>
      <p style={styles.subtitle}>
        가입을 마치셨다면 {role}의 아이디를 입력하여 연결을 진행하세요.
      </p>

      <div style={styles.row}>
        <div style={styles.colLabel}>
          <b>연결 대상</b>
        </div>
        <div style={styles.colField}>
          <div style={styles.inlineGroup}>
            <select
              style={{ ...styles.input, maxWidth: 180 }}
              value={role}
              onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                setRole(e.target.value)
              }
            >
              <option value="보호자">보호자</option>
              <option value="재활사">재활사</option>
            </select>
            <input
              style={{ ...styles.input, minWidth: 280, flex: 1 }}
              placeholder={`${role} 아이디를 입력하세요.`}
              value={targetId}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setTargetId(e.target.value)
              }
            />
            <button
              onClick={() => mockLookup(targetId)}
              style={styles.secondaryBtn}
              disabled={loading}
            >
              {loading ? "조회 중..." : "조회"}
            </button>
          </div>
        </div>
      </div>

      {result && !linked && (
        <div style={styles.resultBox}>
          <div>
            <div style={{ fontWeight: 700 }}>{result.name}</div>
            <div style={{ color: "#6b7280", fontSize: 13 }}>
              {result.relation} • ID: {result.id}
            </div>
          </div>
          <button onClick={approveLink} style={styles.primaryBtn}>
            연결하기
          </button>
        </div>
      )}

      {linked && (
        <div style={styles.successBox}>
          <div>
            <div style={{ fontWeight: 800 }}>연결이 완료되었습니다.</div>
            <div style={{ color: "#6b7280", fontSize: 13 }}>
              이제 보호자/재활사와 함께 진단을 시작할 수 있어요.
            </div>
          </div>
          <a href="#/diagnosis" style={styles.primaryBtn}>
            진단 시작
          </a>
        </div>
      )}
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  wrap: { maxWidth: 960, margin: "0 auto" },
  pageTitle: { fontSize: 28, fontWeight: 800, marginBottom: 12 },
  subtitle: { fontSize: 14, color: "#6b7280", marginBottom: 24 },
  row: {
    display: "grid",
    gridTemplateColumns: "200px 1fr",
    gap: 24,
    alignItems: "center",
    padding: "16px 0",
    borderBottom: "1px solid #f0f0f0",
  },
  colLabel: { fontSize: 16 },
  colField: {},
  inlineGroup: { display: "flex", alignItems: "center", gap: 12 },
  input: {
    height: 44,
    border: "1px solid #e5e7eb",
    borderRadius: 8,
    padding: "0 12px",
    fontSize: 14,
  },
  secondaryBtn: {
    height: 44,
    borderRadius: 8,
    border: "1px solid #2563eb",
    background: "white",
    color: "#2563eb",
    fontWeight: 700,
    cursor: "pointer",
    padding: "0 16px",
  },
  primaryBtn: {
    height: 44,
    borderRadius: 8,
    border: "1px solid #0a0a0a",
    background: "#0a0a0a",
    color: "#fff",
    fontWeight: 800,
    cursor: "pointer",
    padding: "0 20px",
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
  },
  resultBox: {
    marginTop: 16,
    padding: 16,
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#fff",
  },
  successBox: {
    marginTop: 16,
    padding: 16,
    border: "1px solid #d1fae5",
    background: "#ecfdf5",
    borderRadius: 12,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
};
