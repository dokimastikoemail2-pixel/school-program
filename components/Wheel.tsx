
import React from 'react';

interface WheelProps {
  rotation: number;
}

const wheelData = [
  { color: '#ef4444', label: '1' }, // red-500
  { color: '#22c55e', label: '2' }, // green-500
  { color: '#3b82f6', label: '3' }, // blue-500
  { color: '#f97316', label: '4' }, // orange-500
  { color: '#8b5cf6', label: '5' }, // violet-500
];

const wedgePath = "M0,0 L0,-120 A120,120 0 0,1 114.6,-37.0 Z";

const Wheel: React.FC<WheelProps> = ({ rotation }) => {
  return (
    <div className="relative">
      <svg
        id="wheel"
        width="300"
        height="300"
        viewBox="0 0 300 300"
        className="drop-shadow-lg"
        style={{
          transform: `rotate(${rotation}deg)`,
          transition: 'transform 4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}
      >
        <g transform="translate(150,150)">
          {/* Draw all wedges first */}
          {wheelData.map((slice, index) => (
            <g key={`wedge-${slice.label}`} transform={`rotate(${index * 72})`}>
              <path d={wedgePath} fill={slice.color} stroke="white" strokeWidth="2" />
            </g>
          ))}
          {/* Then draw all text on top, so it stays upright relative to the wheel */}
          {wheelData.map((slice, index) => {
              const textAngleRad = ((index * 72) + 36 - 90) * (Math.PI / 180);
              const radius = 85;
              const textX = radius * Math.cos(textAngleRad);
              const textY = radius * Math.sin(textAngleRad);
              return (
                  <text
                      key={`text-${slice.label}`}
                      x={textX}
                      y={textY}
                      dy="0.35em"
                      textAnchor="middle"
                      fill="white"
                      fontSize="24"
                      fontWeight="bold"
                      style={{ pointerEvents: 'none' }}
                  >
                      {slice.label}
                  </text>
              );
          })}
        </g>
        <circle cx="150" cy="150" r="15" fill="white" stroke="#333" strokeWidth="2" />
      </svg>

      {/* Pointer */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2">
        <div className="w-0 h-0 
          border-l-8 border-r-8 border-b-16 
          border-l-transparent border-r-transparent border-b-red-600 
          drop-shadow-md"></div>
      </div>
    </div>
  );
};

export default Wheel;
