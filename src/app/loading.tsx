import { WorkspaceSkeleton } from '@/components/ui/WorkspaceSkeleton';

export default function HomeLoading() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <WorkspaceSkeleton tab="home" includeNavbar />
    </div>
  );
}
