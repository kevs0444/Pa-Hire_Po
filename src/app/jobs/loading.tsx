import { WorkspaceSkeleton } from '@/components/ui/WorkspaceSkeleton';

export default function JobsLoading() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <WorkspaceSkeleton tab="jobs" includeNavbar />
    </div>
  );
}
