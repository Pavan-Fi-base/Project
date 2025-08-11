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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function Module1Content() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Module 1</h2>
      <Tabs defaultValue="submodule1" className="w-full">
        <TabsList>
          <TabsTrigger value="submodule1">Submodule 1</TabsTrigger>
          <TabsTrigger value="submodule2">Submodule 2</TabsTrigger>
          <TabsTrigger value="submodule3">Submodule 3</TabsTrigger>
          <TabsTrigger value="submodule4">Submodule 4</TabsTrigger>
        </TabsList>
        <TabsContent value="submodule1">
          <Card>
            <CardHeader>
              <CardTitle>Submodule 1</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Content for Submodule 1 goes here.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="submodule2">
           <Card>
            <CardHeader>
              <CardTitle>Submodule 2</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Content for Submodule 2 goes here.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="submodule3">
           <Card>
            <CardHeader>
              <CardTitle>Submodule 3</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Content for Submodule 3 goes here.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="submodule4">
           <Card>
            <CardHeader>
              <CardTitle>Submodule 4</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Content for Submodule 4 goes here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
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
