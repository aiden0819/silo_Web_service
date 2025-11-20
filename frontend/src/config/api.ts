/**
 * API 설정 파일
 * 환경 변수에서 백엔드 서버 주소를 가져옵니다.
 */

// Node.js 서버 (인증, 사용자 관련 API)
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Python/FastAPI 서버
// export const PYTHON_API_BASE_URL =
//   import.meta.env.VITE_PYTHON_API_BASE_URL;

/**
 * API 엔드포인트 헬퍼 함수
 *
 * 백엔드 라우트 구조:
 * - /api/auth/* (인증 관련)
 * - /api/* (사용자 관련, path parameter 사용)
 * - /api/token (토큰 관련)
 */
export const api = {
  // 인증 관련
  auth: {
    login: `${API_BASE_URL}/auth/login`, // POST
    signup: `${API_BASE_URL}/auth/signup`, // POST
    logout: `${API_BASE_URL}/auth/logout`, // POST (인증 필요)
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

  // Python 서버 API
  //   python: {
  //     home: `${PYTHON_API_BASE_URL}/home`,
  //     report: `${PYTHON_API_BASE_URL}/report`,
  //     badge: `${PYTHON_API_BASE_URL}/badge`,
  //     gyoan: `${PYTHON_API_BASE_URL}/gyoan`,
  //     progressLog: `${PYTHON_API_BASE_URL}/progresslog`,
  //   },
};

export default api;
