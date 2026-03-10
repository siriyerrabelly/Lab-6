// src/components/Skeleton.jsx
const Skeleton = ({ count = 5 }) => {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          style={{
            width: "200px",
            height: "300px",
            background: "#eee",
            borderRadius: "8px",
            animation: "pulse 1.5s infinite"
          }}
        />
      ))}
      <style>
        {`
          @keyframes pulse {
            0% { opacity: 1; }
            50% { opacity: 0.5; }
            100% { opacity: 1; }
          }
        `}
      </style>
    </div>
  );
};

export default Skeleton;