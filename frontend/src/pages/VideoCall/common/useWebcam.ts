// src/pages/VideoCall/common/useWebcam.ts
import { useEffect, useRef, useState } from "react";

interface UseWebcamOptions {
  isVideoOff?: boolean;
}

export function useWebcam({ isVideoOff = false }: UseWebcamOptions = {}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [cameraActive, setCameraActive] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    let mounted = true;
    let timeoutId: number | null = null;

    const selectRealWebcam = async (): Promise<string | undefined> => {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const videoDevices = devices.filter(
          (device) => device.kind === "videoinput"
        );

        if (videoDevices.length === 0) {
          throw new Error("사용 가능한 카메라가 없습니다");
        }

        // 실제 웹캠 찾기 (버추얼 카메라 제외)
        const realWebcam = videoDevices.find((device) => {
          const label = device.label.toLowerCase();
          return (
            !label.includes("virtual") &&
            !label.includes("obs") &&
            !label.includes("snap") &&
            !label.includes("xsplit") &&
            !label.includes("manycam") &&
            !label.includes("youcam") &&
            !label.includes("e2esoft")
          );
        });

        return realWebcam?.deviceId || videoDevices[0].deviceId;
      } catch (e) {
        console.warn("카메라 목록 조회 실패");
        return undefined;
      }
    };

    const checkCameraPermission = async (): Promise<void> => {
      if (navigator.permissions && navigator.permissions.query) {
        try {
          const permissionStatus = await navigator.permissions.query({
            name: "camera" as PermissionName,
          });

          if (permissionStatus.state === "denied") {
            throw new Error(
              "카메라 권한이 거부되었습니다. 브라우저 설정에서 카메라 권한을 허용해주세요."
            );
          }
        } catch (e) {
          // 권한 확인 실패는 무시 (일부 브라우저에서는 정상)
        }
      }
    };

    const startCamera = async () => {
      try {
        setIsLoading(true);
        setHasError(false);
        setErrorMessage("");

        // 미디어 디바이스 지원 확인
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          throw new Error("이 브라우저는 카메라를 지원하지 않습니다.");
        }

        // 실제 웹캠 선택
        const selectedDeviceId = await selectRealWebcam();

        // 카메라 권한 확인
        await checkCameraPermission();

        // 웹캠 스트림 가져오기
        const constraints = selectedDeviceId
          ? {
              video: { deviceId: { exact: selectedDeviceId } },
              audio: false,
            }
          : {
              video: true,
              audio: false,
            };

        const stream = await navigator.mediaDevices.getUserMedia(constraints);

        if (!mounted) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;

        // 비디오 엘리먼트에 스트림 연결
        if (videoRef.current) {
          const videoElement = videoRef.current;
          videoElement.srcObject = stream;

          videoElement.onloadedmetadata = async () => {
            try {
              await videoElement.play();
              setIsLoading(false);
              setCameraActive(true);
            } catch (error) {
              console.error("비디오 재생 오류:", error);
              setIsLoading(false);
            }
          };

          videoElement.onplay = () => {
            setIsLoading(false);
            setCameraActive(true);
          };

          videoElement.onerror = (e) => {
            console.error("비디오 엘리먼트 오류:", e);
            setHasError(true);
            setIsLoading(false);
          };

          // 타임아웃 설정 - 5초 후에도 활성화되지 않으면 강제로 해제
          timeoutId = setTimeout(() => {
            setIsLoading(false);
            if (streamRef.current && streamRef.current.active) {
              setCameraActive(true);
            }
          }, 5000) as unknown as number;
        }
      } catch (error) {
        console.error("카메라 접근 오류:", error);

        if (error instanceof Error) {
          setErrorMessage(error.message);

          // 일반적인 오류 유형별 안내
          if (error.name === "NotAllowedError") {
            setErrorMessage(
              "카메라 권한이 거부되었습니다. 브라우저 주소창의 카메라 아이콘을 클릭하여 권한을 허용해주세요."
            );
          } else if (error.name === "NotFoundError") {
            setErrorMessage(
              "카메라를 찾을 수 없습니다. 카메라가 연결되어 있는지 확인해주세요."
            );
          } else if (error.name === "NotReadableError") {
            setErrorMessage(
              "카메라가 다른 프로그램에서 사용 중입니다. 다른 앱을 종료하고 다시 시도해주세요."
            );
          } else if (error.name === "OverconstrainedError") {
            setErrorMessage("요청한 카메라 설정을 지원하지 않습니다.");
          } else if (error.name === "SecurityError") {
            setErrorMessage(
              "보안 오류: HTTPS 또는 localhost에서만 카메라를 사용할 수 있습니다."
            );
          }
        } else {
          setErrorMessage("알 수 없는 오류가 발생했습니다.");
        }

        setHasError(true);
        setIsLoading(false);
      }
    };

    const stopCamera = () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => {
          track.stop();
        });
        streamRef.current = null;
      }
      setCameraActive(false);
    };

    if (!isVideoOff) {
      startCamera();
    } else {
      stopCamera();
      setIsLoading(false);
    }

    // 클린업 함수
    return () => {
      mounted = false;
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      stopCamera();
    };
  }, [isVideoOff]);

  return {
    videoRef,
    hasError,
    isLoading,
    cameraActive,
    errorMessage,
  };
}

