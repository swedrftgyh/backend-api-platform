import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-600 to-blue-600 text-white">
      <h1 className="text-4xl font-bold mb-8">🎮 اختر لعبتك</h1>
      <div className="grid grid-cols-1 gap-6">
        <Link to="/game/tic-tac-toe">
          <div className="p-6 bg-white/20 rounded-2xl shadow-lg cursor-pointer hover:scale-105 transition">
            <h2 className="text-2xl">❌⭕ لعبة إكس أو</h2>
            <p className="text-sm">اضغط للعب الآن</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
