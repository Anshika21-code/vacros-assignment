import { Stage, Layer, Image, Line } from "react-konva";
import { useEffect, useState } from "react";
import Rectangle from "../components/Rectangle";
import useImage from "use-image";
import "./CanvasPage.css";

export default function CanvasPage({ token }) {
  const [rectangles, setRectangles] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [newRect, setNewRect] = useState(null);
  const [bgImage] = useImage("/road.jpg"); // put image in public/

  useEffect(() => {
    fetch("http://localhost:5000/annotations", {
      headers: { Authorization: token },
    })
      .then((res) => res.json())
      .then(setRectangles);
  }, [token]);

  const handleMouseDown = (e) => {
    const pos = e.target.getStage().getPointerPosition();
    setNewRect({ x: pos.x, y: pos.y, width: 0, height: 0 });
  };

  const handleMouseMove = (e) => {
    if (!newRect) return;
    const pos = e.target.getStage().getPointerPosition();
    setNewRect({
      ...newRect,
      width: pos.x - newRect.x,
      height: pos.y - newRect.y,
    });
  };

  const handleMouseUp = async () => {
    if (!newRect) return;

    const saved = {
      ...newRect,
      id: rectangles.length + 1,
    };

    setRectangles([...rectangles, saved]);

    await fetch("http://localhost:5000/annotations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify(newRect),
    });

    setNewRect(null);
  };

  return (
    <div className="canvas-layout">
      {/* LEFT TOOLBAR */}
      <div className="left-toolbar">
        <div className="tool">⬚</div>
        <div className="tool">✋</div>
        <div className="tool">＋</div>
        <div className="tool">－</div>
      </div>

      {/* CANVAS */}
      <Stage
        width={1000}
        height={600}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        className="canvas-stage"
      >
        <Layer>
          {/* Background Image */}
          {bgImage && (
            <Image
              image={bgImage}
              width={1000}
              height={600}
              opacity={0.85}
            />
          )}

          {/* Crosshair */}
          <Line points={[500, 0, 500, 600]} stroke="#444" />
          <Line points={[0, 300, 1000, 300]} stroke="#444" />

          {/* Rectangles */}
          {rectangles.map((rect, i) => (
            <Rectangle
              key={i}
              shapeProps={rect}
              label={`Annotation ${i + 1}`}
              isSelected={selectedId === i}
              onSelect={() => setSelectedId(i)}
              onChange={(newAttrs) => {
                const updated = rectangles.slice();
                updated[i] = newAttrs;
                setRectangles(updated);
              }}
            />
          ))}

          {newRect && (
            <Rectangle
              shapeProps={newRect}
              label=""
              isSelected={false}
              onChange={() => {}}
            />
          )}
        </Layer>
      </Stage>
    </div>
  );
}
