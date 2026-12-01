import { WorkspaceSkeleton } from '@/components/ui/WorkspaceSkeleton';

export default function ApplicationsLoading() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <WorkspaceSkeleton tab="applications" includeNavbar />
    </div>
  );
}
