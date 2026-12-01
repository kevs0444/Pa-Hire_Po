import { WorkspaceSkeleton } from '@/components/ui/WorkspaceSkeleton';

export default function AnalyticsLoading() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <WorkspaceSkeleton tab="analytics" includeNavbar />
    </div>
  );
}
