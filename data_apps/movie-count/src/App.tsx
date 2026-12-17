import { MovieCount } from "./components/MovieCount";

export default function App() {
  return (
    <div
      style={{
        background: "#f5f7fa",
        boxSizing: "border-box",
        fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
        minHeight: "100vh",
        padding: 24,
      }}
    >
      <h1 style={{ color: "#1f2937", margin: "0 0 16px" }}>Pagila movies</h1>

      <MovieCount />
    </div>
  );
}
