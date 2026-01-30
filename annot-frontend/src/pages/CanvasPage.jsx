import { Stage, Layer, Image, Line } from "react-konva";
import { useEffect, useState } from "react";
import Rectangle from "../components/Rectangle";
import "./CanvasPage.css";

export default function CanvasPage({ token }) {
  const [rectangles, setRectangles] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [newRect, setNewRect] = useState(null);
  const [bgImage, setBgImage] = useState(null);
  const [scale, setScale] = useState(1);
  const [history, setHistory] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const [cursorPos, setCursorPos] = useState(null);


useEffect(() => {
  const img = new window.Image();
  img.src = "/road.jpg"; // image must be in public/
  img.onload = () => setBgImage(img);
}, []);


  useEffect(() => {
  fetch("http://localhost:5000/annotations", {
    headers: { Authorization: token },
  })
    .then(res => res.json())
    .then(setRectangles);
}, [token]);


  const handleMouseDown = (e) => {
  const stage = e.target.getStage();
  const clickedOnEmpty =
    e.target === stage || e.target.getClassName() === "Image";

  if (!clickedOnEmpty) return;

  const pos = stage.getPointerPosition();
  setNewRect({
    x: pos.x,
    y: pos.y,
    width: 0,
    height: 0,
  });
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

  if (Math.abs(newRect.width) < 5 || Math.abs(newRect.height) < 5) {
    setNewRect(null);
    return;
  }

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



  const STAGE_WIDTH = 1000;
  const STAGE_HEIGHT = 600;
  
  let imageX = 0;
  let imageY = 0;
  
  if (bgImage) {
    imageX = (STAGE_WIDTH - bgImage.width) / 2;
    imageY = (STAGE_HEIGHT - bgImage.height) / 2;
  }


  return (
  <div className="canvas-layout">
    {/* LEFT TOOLBAR */}
    <div className="left-toolbar">
      <div className="tool">⬚</div>
      <div className="tool">✋</div>
      <div className="tool">＋</div>
      <div className="tool">－</div>
    </div>

    {/* CANVAS CENTER WRAPPER */}
    <div className="canvas-container">
      <Stage
        width={1000}
        height={600}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        className="canvas-stage"
      >
        <Layer>
          {/* BACKGROUND IMAGE (CENTERED) */}
          {bgImage && (
            <Image
              image={bgImage}
              x={(1000 - bgImage.width) / 2}
              y={(600 - bgImage.height) / 2}
              opacity={0.85}
            />
          )}

          {/* CROSSHAIR */}
          <Line points={[500, 0, 500, 600]} stroke="#444" />
          <Line points={[0, 300, 1000, 300]} stroke="#444" />

          {/* SAVED RECTANGLES */}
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

          {/* CURRENT DRAWING RECTANGLE */}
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
  </div>
);

}
