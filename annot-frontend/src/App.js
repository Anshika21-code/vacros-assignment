// import React, { useState, useEffect, useRef } from 'react';
// import { Stage, Layer, Rect, Transformer } from 'react-konva';
// import axios from 'axios';
// import Login from './Login';
// import { v4 as uuidv4 } from 'uuid';

// axios.defaults.baseURL = 'http://localhost:5000';

// function App() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [token, setToken] = useState(localStorage.getItem('token'));
//   const [rectangles, setRectangles] = useState([]);
//   const [selectedId, setSelectedId] = useState(null);
//   const stageRef = useRef();
//   const transformerRef = useRef();
//   const isDrawing = useRef(false);

//   const loadAnnotations = async () => {
//     try {
//       const res = await axios.get('/annotations', {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       setRectangles(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     if (token && isLoggedIn) loadAnnotations();
//   }, [token, isLoggedIn]);

//   const onLogin = (newToken) => {
//     localStorage.setItem('token', newToken);
//     setToken(newToken);
//     setIsLoggedIn(true);
//   };

//   if (!isLoggedIn) return <Login onLogin={onLogin} />;

//   return (
//     <div>
//       <div style={{ padding: 10 }}>
//         <button onClick={loadAnnotations}>Load</button>
//         <button onClick={() => console.log('Save clicked')}>Save</button>
//         <button onClick={() => setRectangles([])}>Clear All</button>
//       </div>
//       <Stage width={800} height={600} ref={stageRef}>
//         <Layer>
//           {rectangles.map((rect) => (
//             <Rect
//               key={rect.id}
//               x={rect.x}
//               y={rect.y}
//               width={Math.max(1, rect.width)}
//               height={Math.max(1, rect.height)}
//               fill={rect.fill}
//               stroke="#000"
//               strokeWidth={2}
//               draggable
//               onClick={() => setSelectedId(rect.id)}
//               onDragEnd={(e) => {
//                 setRectangles(rects =>
//                   rects.map(r =>
//                     r.id === rect.id
//                       ? { ...r, x: e.target.x(), y: e.target.y() }
//                       : r
//                   )
//                 );
//               }}
//             />
//           ))}
//           {selectedId && (
//             <Transformer
//               ref={transformerRef}
//               selectedShape={rectangles.find(r => r.id === selectedId)}
//             />
//           )}
//         </Layer>
//       </Stage>
//     </div>
//   );
// }

// export default App;


import { useState } from "react";
import Login from "./pages/Login";
import CanvasPage from "./pages/CanvasPage";

function App() {
  const [token, setToken] = useState(null);

  return token ? (
    <CanvasPage token={token} />
  ) : (
    <Login setToken={setToken} />
  );
}

export default App;
