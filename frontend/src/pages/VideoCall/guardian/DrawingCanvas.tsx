// src/pages/VideoCall/guardian/DrawingCanvas.tsx
// Konva를 사용한 그리기 캔버스
import { useRef, useState, useEffect } from "react";
import { Stage, Layer, Line } from "react-konva";

interface DrawingCanvasProps {
  penColor: string;
  onClear: () => void;
  onUndo: () => void;
  clearTrigger: number;
  undoTrigger: number;
}

interface LineData {
  points: number[];
  stroke: string;
  strokeWidth: number;
}

export default function DrawingCanvas({
  penColor,
  clearTrigger,
  undoTrigger,
}: DrawingCanvasProps) {
  const [lines, setLines] = useState<LineData[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const stageRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  // 컨테이너 크기에 맞춰 캔버스 크기 조정
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const { clientWidth, clientHeight } = containerRef.current;
        setDimensions({ width: clientWidth, height: clientHeight });
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // 클리어 트리거
  useEffect(() => {
    if (clearTrigger > 0) {
      setLines([]);
    }
  }, [clearTrigger]);

  // 되돌리기 트리거
  useEffect(() => {
    if (undoTrigger > 0) {
      setLines((prevLines) => prevLines.slice(0, -1));
    }
  }, [undoTrigger]);

  const handleMouseDown = (e: any) => {
    setIsDrawing(true);
    const pos = e.target.getStage().getPointerPosition();
    setLines([...lines, { points: [pos.x, pos.y], stroke: penColor, strokeWidth: 3 }]);
  };

  const handleMouseMove = (e: any) => {
    if (!isDrawing) return;

    const stage = e.target.getStage();
    const point = stage.getPointerPosition();
    const lastLine = lines[lines.length - 1];

    // 마지막 라인에 새로운 포인트 추가
    lastLine.points = lastLine.points.concat([point.x, point.y]);

    // 라인 배열 업데이트
    lines.splice(lines.length - 1, 1, lastLine);
    setLines(lines.concat());
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
  };

  return (
    <div
      ref={containerRef}
      className="w-full h-full"
      style={{ cursor: "crosshair" }}
    >
      <Stage
        ref={stageRef}
        width={dimensions.width}
        height={dimensions.height}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchStart={handleMouseDown}
        onTouchMove={handleMouseMove}
        onTouchEnd={handleMouseUp}
      >
        <Layer>
          {lines.map((line, i) => (
            <Line
              key={i}
              points={line.points}
              stroke={line.stroke}
              strokeWidth={line.strokeWidth}
              tension={0.5}
              lineCap="round"
              lineJoin="round"
              globalCompositeOperation="source-over"
            />
          ))}
        </Layer>
      </Stage>
    </div>
  );
}

