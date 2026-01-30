import { Rect, Transformer, Text, Group } from "react-konva";
import { useEffect, useRef } from "react";

export default function Rectangle({
  shapeProps,
  isSelected,
  onSelect,
  onChange,
  label,
}) {
  const shapeRef = useRef();
  const trRef = useRef();

  useEffect(() => {
    if (isSelected) {
      trRef.current.nodes([shapeRef.current]);
      trRef.current.getLayer().batchDraw();
    }
  }, [isSelected]);

  return (
    <>
      <Group onClick={onSelect} onTap={onSelect}>
        <Rect
          ref={shapeRef}
          {...shapeProps}
          stroke={isSelected ? "#38bdf8" : "#ef4444"}
          strokeWidth={2}
          draggable
          onDragEnd={(e) =>
            onChange({
              ...shapeProps,
              x: e.target.x(),
              y: e.target.y(),
            })
          }
          onTransformEnd={() => {
            const node = shapeRef.current;
            const scaleX = node.scaleX();
            const scaleY = node.scaleY();

            node.scaleX(1);
            node.scaleY(1);

            onChange({
              ...shapeProps,
              x: node.x(),
              y: node.y(),
              width: Math.max(10, node.width() * scaleX),
              height: Math.max(10, node.height() * scaleY),
            });
          }}
        />

        {isSelected && (
          <Text
            text={label}
            x={shapeProps.x + 5}
            y={shapeProps.y - 20}
            fontSize={14}
            fill="#38bdf8"
          />
        )}
      </Group>

      {isSelected && <Transformer ref={trRef} />}
    </>
  );
}
