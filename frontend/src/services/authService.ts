import api from "../config/api";

/**
 * API 응답 타입 정의
 */
export interface ApiResponse<T = any> {
  ok: boolean;
  error?: string;
  data?: T;
}

/**
 * 회원가입 요청 타입
 */
export interface SignupRequest {
  userId: string;
  password: string;
}

/**
 * 회원가입 응답 타입
 */
export interface SignupResponse {
  ok: boolean;
  user?: {
    user_id: string;
    type: string;
    data: any;
  };
  error?: string;
}

/**
 * 로그인 요청 타입
 */
export interface LoginRequest {
  userId: string;
  password: string;
}

/**
 * 로그인 응답 타입
 */
export interface LoginResponse {
  ok: boolean;
  token?: string;
  user?: {
    user_id: string;
    type: string;
    data: any;
  };
  error?: string;
}

/**
 * 중복확인 응답 타입
 */
export interface DuplCheckResponse {
  ok: boolean;
  available: boolean;
  error?: string;
}

/**
 * 인증 관련 API 서비스
 */
export const authService = {
  /**
   * 회원가입
   * @param signupData 회원가입 정보
   * @returns 회원가입 결과
   */
  async signup(signupData: SignupRequest): Promise<SignupResponse> {
    try {
      const response = await fetch(api.auth.signup, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // 쿠키를 포함하여 전송
        body: JSON.stringify({
          userId: signupData.userId,
          password: signupData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          ok: false,
          error:
            response.status === 409
              ? "이미 사용 중인 아이디입니다."
              : response.status === 400
              ? data.error || "입력 정보를 확인해주세요."
              : data.error || "회원가입에 실패했습니다.",
        };
      }

      return {
        ok: data.ok || false,
        user: data.user,
        error: data.error,
      };
    } catch (error) {
      console.error("회원가입 오류:", error);
      return {
        ok: false,
        error: "네트워크 오류가 발생했습니다. 다시 시도해주세요.",
      };
    }
  },

  /**
   * 로그인
   * @param loginData 로그인 정보
   * @returns 로그인 결과
   */
  async login(loginData: LoginRequest): Promise<LoginResponse> {
    try {
      const response = await fetch(api.auth.login, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // 쿠키를 포함하여 전송
        body: JSON.stringify({
          userId: loginData.userId,
          password: loginData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          ok: false,
          error:
            response.status === 401
              ? "아이디 또는 비밀번호가 일치하지 않습니다."
              : response.status === 400
              ? data.error || "입력 정보를 확인해주세요."
              : data.error || "로그인에 실패했습니다.",
        };
      }

      return {
        ok: data.ok || false,
        token: data.token,
        user: data.user,
        error: data.error,
      };
    } catch (error) {
      console.error("로그인 오류:", error);
      return {
        ok: false,
        error: "네트워크 오류가 발생했습니다. 다시 시도해주세요.",
      };
    }
  },

  /**
   * 로그아웃
   * @returns 로그아웃 결과
   */
  async logout(): Promise<ApiResponse> {
    try {
      const response = await fetch(api.auth.logout, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // 쿠키를 포함하여 전송
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          ok: false,
          error: data.error || "로그아웃에 실패했습니다.",
        };
      }

      return {
        ok: data.ok || false,
        error: data.error,
      };
    } catch (error) {
      console.error("로그아웃 오류:", error);
      return {
        ok: false,
        error: "네트워크 오류가 발생했습니다. 다시 시도해주세요.",
      };
    }
  },

  /**
   * 아이디 중복확인
   * @param username 확인할 아이디
   * @returns 중복확인 결과
   */
  async checkDuplicate(username: string): Promise<DuplCheckResponse> {
    try {
      // 기본 형식 검증
      if (!/^[a-zA-Z0-9_]{3,}$/.test(username)) {
        return {
          ok: false,
          available: false,
          error: "아이디 형식이 올바르지 않습니다. (영문, 숫자, _ 3자 이상)",
        };
      }

      const response = await fetch(api.user.duplCheck(username), {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          ok: false,
          available: false,
          error: data.error || "중복확인에 실패했습니다.",
        };
      }

      return {
        ok: data.ok || false,
        available: data.available || false,
        error: data.error,
      };
    } catch (error) {
      console.error("중복확인 오류:", error);
      return {
        ok: false,
        available: false,
        error: "네트워크 오류가 발생했습니다. 다시 시도해주세요.",
      };
    }
  },
};

export default authService;

