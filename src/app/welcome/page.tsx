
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
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useToast } from "@/hooks/use-toast";


function RegressionExecutionsContent() {
    const [activeSubmodule, setActiveSubmodule] = useState<string | null>(null);
    const [environment, setEnvironment] = useState<string>("");
    const [selectedSubmodule, setSelectedSubmodule] = useState<string | null>(null);
    const [isAlertOpen, setIsAlertOpen] = useState(false);
    const { toast } = useToast();
  
    const submodules = ["ICT INBOUND", "ICT OUTBOUND", "DOMS", "DDMS", "Payroll"];
  
    const handleSubmoduleClick = (submodule: string) => {
      if (!environment) {
        toast({
          variant: "destructive",
          title: "Environment Not Selected",
          description: "Please select an environment before executing a submodule.",
        });
        return;
      }
      setSelectedSubmodule(submodule);
      setIsAlertOpen(true);
    };
  
    const handleConfirmExecute = () => {
      if (selectedSubmodule) {
        setActiveSubmodule(selectedSubmodule);
        // You can add execution logic here, for example:
        toast({
          title: `Executing ${selectedSubmodule}`,
          description: `Running on ${environment.toUpperCase()} environment.`,
        });
      }
      setIsAlertOpen(false);
      setSelectedSubmodule(null);
    };
  
    const handleCancelExecute = () => {
      setIsAlertOpen(false);
      setSelectedSubmodule(null);
    };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Regression Executions</h2>
        <div className="w-full md:w-[280px]">
          <Select onValueChange={setEnvironment} value={environment}>
            <SelectTrigger id="environment-select">
              <SelectValue placeholder="Select an environment" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Environments</SelectLabel>
                <SelectItem value="sit">SIT</SelectItem>
                <SelectItem value="preprod">PREPROD</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {submodules.map((submodule) => (
          <Card
            key={submodule}
            className={`transition-shadow ${activeSubmodule === submodule ? 'ring-2 ring-primary' : ''} ${!environment ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:shadow-lg'}`}
            onClick={() => environment && handleSubmoduleClick(submodule)}
          >
            <CardHeader>
              <CardTitle>{submodule}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>
       <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Execute {selectedSubmodule}?</AlertDialogTitle>
            <AlertDialogDescription>
              Do you want to Execute the same?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={handleCancelExecute}>No</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmExecute}>Yes</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}


export default function WelcomePage() {
  const router = useRouter();
  const [username, setUsername] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeModule, setActiveModule] = useState<string | null>(null);

  const modules = ["Regression Executions", "Single File Execution", "Database Status Check", "PSh utilities", "Module 5"];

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
                        size="default"
                      >
                        <Box />
                        <span className="font-normal">{moduleName}</span>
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
              {activeModule === 'Regression Executions' && <RegressionExecutionsContent />}
              {activeModule && activeModule !== 'Regression Executions' && (
                <div>
                  <h2 className="text-xl font-semibold">Welcome to {activeModule}</h2>
                  <p className="text-muted-foreground mt-2">
                      This is the main content area for {activeModule}. You can start building your application here.
                  </p>
                </div>
              )}
              {!activeModule && (
                <div>
                  <h2 className="text-xl font-semibold">Welcome, {username}!</h2>
                  <p className="text-muted-foreground mt-2">
                    Please select a module from the sidebar to get started.
                  </p>
                </div>
              )}
            </main>
        </SidebarInset>
    </SidebarProvider>
  );
}
