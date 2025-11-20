/**
 * API 설정 파일
 * 환경 변수에서 백엔드 서버 주소를 가져옵니다.
 */

// Node.js 서버 (인증, 사용자 관련 API)
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Python/FastAPI 서버 (AI, 리포트, 교안, 배지 등)
export const PYTHON_API_BASE_URL = import.meta.env.VITE_PYTHON_API_BASE_URL;

/**
 * API 엔드포인트 헬퍼 함수
 *
 * Express 서버 (Node.js):
 * - /api/login, /api/signup, /api/logout (인증 관련)
 * - /api/me, /api/dupl_check, /api/:userId (사용자 관련)
 * - /api/token (토큰 관련)
 *
 * FastAPI 서버 (Python):
 * - /home (홈 데이터)
 * - /report (리포트 생성)
 * - /progresslog (진행 로그)
 * - /generate_gyoan (교안 생성)
 * - /badges (배지 - prefix 사용)
 * - /users (사용자 - prefix 사용)
 * - /gyoans (교안 - prefix 사용)
 * - /user-maps (사용자 맵 - prefix 사용)
 * - /user-map-feedbacks (피드백 - prefix 사용)
 * - /user-gyoan-maps (사용자 교안 맵 - prefix 사용)
 */
export const api = {
  // 인증 관련 (Express 서버 - /api/*)
  auth: {
    login: `${API_BASE_URL}/login`, // POST /api/login
    signup: `${API_BASE_URL}/signup`, // POST /api/signup
    logout: `${API_BASE_URL}/logout`, // POST /api/logout (인증 필요)
  },

  // 사용자 관련 (GET /api/*)
  user: {
    // GET /api/me - 현재 로그인한 사용자 정보 가져오기
    me: `${API_BASE_URL}/me`,

    // GET /api/:userId - 특정 사용자 정보 가져오기 (path parameter)
    byUserId: (userId: string) => `${API_BASE_URL}/${userId}`,

    // GET /api/dupl_check?username=foo - 사용자명 중복 체크 (query parameter)
    duplCheck: (username: string) =>
      `${API_BASE_URL}/dupl_check?username=${encodeURIComponent(username)}`,
  },

  // 토큰 관련
  token: {
    refresh: `${API_BASE_URL}/token`, // POST
  },

  // FastAPI 서버 - Python API
  python: {
    // 홈 데이터 조회
    home: `${PYTHON_API_BASE_URL}/home`, // GET

    // 리포트 생성
    report: `${PYTHON_API_BASE_URL}/report`, // POST

    // 진행 로그
    progressLog: {
      create: `${PYTHON_API_BASE_URL}/progresslog`, // POST
      getById: (id: number) => `${PYTHON_API_BASE_URL}/progresslog/${id}`, // GET
      getAll: `${PYTHON_API_BASE_URL}/progresslog`, // GET
      update: (id: number) => `${PYTHON_API_BASE_URL}/progresslog/${id}`, // PUT
    },

    // 교안 생성 (TTS)
    generateGyoan: (subject: string, userId: string) =>
      `${PYTHON_API_BASE_URL}/generate_gyoan?subject=${encodeURIComponent(
        subject
      )}&user_id=${encodeURIComponent(userId)}`, // GET

    // 배지
    badge: {
      create: `${PYTHON_API_BASE_URL}/badges`, // POST
      getById: (id: number) => `${PYTHON_API_BASE_URL}/badges/${id}`, // GET
      getAll: `${PYTHON_API_BASE_URL}/badges`, // GET
      update: (id: number) => `${PYTHON_API_BASE_URL}/badges/${id}`, // PUT
      delete: (id: number) => `${PYTHON_API_BASE_URL}/badges/${id}`, // DELETE
    },

    // 교안
    gyoan: {
      create: `${PYTHON_API_BASE_URL}/gyoans`, // POST
      getById: (id: number) => `${PYTHON_API_BASE_URL}/gyoans/${id}`, // GET
      getAll: `${PYTHON_API_BASE_URL}/gyoans`, // GET
      update: (id: number) => `${PYTHON_API_BASE_URL}/gyoans/${id}`, // PUT
      delete: (id: number) => `${PYTHON_API_BASE_URL}/gyoans/${id}`, // DELETE
    },

    // 사용자 맵
    userMap: {
      create: `${PYTHON_API_BASE_URL}/user-maps`, // POST
      getById: (id: number) => `${PYTHON_API_BASE_URL}/user-maps/${id}`, // GET
      getAll: `${PYTHON_API_BASE_URL}/user-maps`, // GET
      update: (id: number) => `${PYTHON_API_BASE_URL}/user-maps/${id}`, // PUT
      delete: (id: number) => `${PYTHON_API_BASE_URL}/user-maps/${id}`, // DELETE
    },

    // 사용자 맵 피드백
    userMapFeedback: {
      create: `${PYTHON_API_BASE_URL}/user-map-feedbacks`, // POST
      getById: (id: number) =>
        `${PYTHON_API_BASE_URL}/user-map-feedbacks/${id}`, // GET
      getAll: `${PYTHON_API_BASE_URL}/user-map-feedbacks`, // GET
      update: (id: number) => `${PYTHON_API_BASE_URL}/user-map-feedbacks/${id}`, // PUT
      delete: (id: number) => `${PYTHON_API_BASE_URL}/user-map-feedbacks/${id}`, // DELETE
    },

    // 사용자 교안 맵
    userGyoanMap: {
      create: `${PYTHON_API_BASE_URL}/user-gyoan-maps`, // POST
      getById: (id: number) => `${PYTHON_API_BASE_URL}/user-gyoan-maps/${id}`, // GET
      getAll: `${PYTHON_API_BASE_URL}/user-gyoan-maps`, // GET
      update: (id: number) => `${PYTHON_API_BASE_URL}/user-gyoan-maps/${id}`, // PUT
      delete: (id: number) => `${PYTHON_API_BASE_URL}/user-gyoan-maps/${id}`, // DELETE
    },

    // 사용자 (Python 서버)
    userPython: {
      create: `${PYTHON_API_BASE_URL}/users`, // POST
      getById: (id: number) => `${PYTHON_API_BASE_URL}/users/${id}`, // GET
      getAll: `${PYTHON_API_BASE_URL}/users`, // GET
      update: (id: number) => `${PYTHON_API_BASE_URL}/users/${id}`, // PUT
      delete: (id: number) => `${PYTHON_API_BASE_URL}/users/${id}`, // DELETE
    },
  },
};

export default api;
