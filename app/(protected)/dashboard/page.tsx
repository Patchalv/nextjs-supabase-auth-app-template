import { LogoutButton } from '@/src/presentation/components/LogoutButton';

export default function DashboardPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold">Welcome to Your Dashboard</h1>
      <p className="mt-4 text-muted-foreground">
        You're successfully authenticated! Start building your app here.
      </p>
      <div className="mt-8">
        <LogoutButton />
      </div>
    </main>
  );
}
