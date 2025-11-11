import { SidebarTrigger } from "@/components/ui/sidebar";

type DashboardHeaderProps = {
    title: string;
    children?: React.ReactNode;
};

export function DashboardHeader({ title, children }: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
        <SidebarTrigger className="sm:hidden" />
        <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
            {title}
        </h1>
        <div className="relative ml-auto flex-1 md:grow-0">
            {/* Can add a search bar here if needed */}
        </div>
        <div className="flex items-center gap-2">
            {children}
        </div>
    </header>
  );
}
