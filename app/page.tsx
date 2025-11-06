import { Button } from '@/src/presentation/components/ui/button';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold">Next.js + Supabase Auth Template</h1>
      <p className="mt-4 text-muted-foreground">
        Production-ready authentication with Clean Architecture
      </p>
      <div className="mt-8">
        <Button>Get Started</Button>
      </div>
    </main>
  );
}
