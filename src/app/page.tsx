import VoiceComponent from "@/components/VoiceComponent";
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute -z-10 w-[500px] h-[500px] rounded-full bg-gradient-to-r from-purple-500/30 to-blue-500/30 blur-[100px] animate-pulse" />

      <small className="text-sm text-gray-500">Helpdesk AI | UPA TIK</small>
      <h1 className="text-4xl font-bold mb-6">IT Helpdesk Voice Agent</h1>
      <VoiceComponent />
      {/* Info */}
        <div className="bg-blue-50 rounded-lg p-4 text-sm text-gray-700 padding-4 mt-6 w-[450px]">
          <p className="font-semibold mb-2">ℹ️ Informasi:</p>
          <ul className="list-disc list-inside space-y-1 text-xs">
            <li className="font-bold">Klik tombol hitam untuk memulai panggilan</li>
            <li className="font-bold">Pastikan microphone sudah diizinkan</li>
            <li className="font-bold">Tahap alpha, jadi akan ada bug.</li>
          </ul>
        </div>
    </main>
  );
}
