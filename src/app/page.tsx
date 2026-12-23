import HealthStatus from "@/features/health/HealthStatus";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-4xl font-bold">Maath</h1>
      <p>Turf and court booking in Dhaka.</p>
      <HealthStatus />
    </main>
  );
}
