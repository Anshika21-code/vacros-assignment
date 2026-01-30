import { Stage, Layer } from "react-konva";
import { useState, useEffect } from "react";
import Rectangle from "../components/Rectangle";

export default function CanvasPage({ token }) {
  const [rectangles, setRectangles] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [newRect, setNewRect] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/annotations", {
      headers: { Authorization: token },
    })
      .then(res => res.json())
      .then(setRectangles);
  }, []);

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

    setRectangles([...rectangles, newRect]);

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
    <div>
      <h3>Rectangle Annotation Canvas</h3>

      <Stage
        width={900}
        height={500}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        style={{ border: "1px solid black" }}
      >
        <Layer>
          {rectangles.map((rect, i) => (
            <Rectangle
              key={i}
              shapeProps={rect}
              isSelected={i === selectedId}
              onSelect={() => setSelectedId(i)}
              onChange={(newAttrs) => {
                const rects = rectangles.slice();
                rects[i] = newAttrs;
                setRectangles(rects);
              }}
            />
          ))}

          {newRect && (
            <Rectangle
              shapeProps={newRect}
              isSelected={false}
              onChange={() => {}}
            />
          )}
        </Layer>
      </Stage>
    </div>
  );
}
