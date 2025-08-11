"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Box, LogOut } from "lucide-react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

function Module1Content() {
  return (
    <div className="space-y-4">
        <h2 className="text-xl font-semibold">Module 1</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col space-y-2">
                <label htmlFor="field1">Sample Field 1</label>
                <input id="field1" type="text" className="border border-gray-300 rounded-md p-2" placeholder="Enter value for field 1" />
            </div>
            <div className="flex flex-col space-y-2">
                <label htmlFor="field2">Sample Field 2</label>
                <input id="field2" type="text" className="border border-gray-300 rounded-md p-2" placeholder="Enter value for field 2" />
            </div>
            <div className="flex flex-col space-y-2">
                <label htmlFor="field3">Sample Field 3</label>
                <input id="field3" type="text" className="border border-gray-300 rounded-md p-2" placeholder="Enter value for field 3" />
            </div>
            <div className="flex flex-col space-y-2">
                <label htmlFor="field4">Sample Field 4</label>
                <input id="field4" type="text" className="border border-gray-300 rounded-md p-2" placeholder="Enter value for field 4" />
            </div>
            <div className="flex flex-col space-y-2">
                <label htmlFor="field5">Sample Field 5</label>
                <input id="field5" type="text" className="border border-gray-300 rounded-md p-2" placeholder="Enter value for field 5" />
            </div>
        </div>
    </div>
  );
}


export default function WelcomePage() {
  const router = useRouter();
  const [username, setUsername] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeModule, setActiveModule] = useState("Module 1");

  const modules = ["Module 1", "Module 2", "Module 3", "Module 4", "Module 5"];

  useEffect(() => {
    const isLoggedIn = sessionStorage.getItem("isLoggedIn");
    if (isLoggedIn !== "true") {
      router.replace("/");
    } else {
      setUsername(sessionStorage.getItem("username"));
      setIsLoading(false);
    }
  }, [router]);

  const handleLogout = () => {
    sessionStorage.removeItem("isLoggedIn");
    sessionStorage.removeItem("username");
    router.push("/");
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-4">
        <div className="w-full max-w-md space-y-4">
            <Skeleton className="h-16 w-16 rounded-full mx-auto" />
            <Skeleton className="h-8 w-48 mx-auto" />
            <Skeleton className="h-4 w-64 mx-auto" />
            <Skeleton className="h-10 w-full" />
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider>
        <Sidebar>
            <SidebarHeader>
                <div className="flex items-center gap-2">
                    <Avatar>
                        <AvatarImage src={`https://placehold.co/40x40.png`} data-ai-hint="avatar" />
                        <AvatarFallback>{username?.charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                        <span className="font-semibold">{username}</span>
                        <span className="text-xs text-muted-foreground">Welcome!</span>
                    </div>
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                  {modules.map((moduleName) => (
                    <SidebarMenuItem key={moduleName}>
                      <SidebarMenuButton
                        tooltip={moduleName}
                        isActive={activeModule === moduleName}
                        onClick={() => setActiveModule(moduleName)}
                      >
                        <Box />
                        <span>{moduleName}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton onClick={handleLogout} tooltip="Logout">
                            <LogOut />
                            <span>Logout</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
        <SidebarInset>
            <header className="flex items-center justify-between p-4 border-b">
                <div className="flex items-center gap-2">
                    <SidebarTrigger className="md:hidden" />
                    <h1 className="text-2xl font-bold">Dashboard</h1>
                </div>
                <Button onClick={handleLogout} variant="outline">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                </Button>
            </header>
            <main className="p-4">
              {activeModule === 'Module 1' && <Module1Content />}
              {activeModule !== 'Module 1' && (
                <div>
                  <h2 className="text-xl font-semibold">Welcome to {activeModule}</h2>
                  <p className="text-muted-foreground mt-2">
                      This is the main content area for {activeModule}. You can start building your application here.
                  </p>
                </div>
              )}
            </main>
        </SidebarInset>
    </SidebarProvider>
  );
}
