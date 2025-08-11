"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import * as XLSX from "xlsx";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { FileUp, LogIn, Sheet } from "lucide-react";

const formSchema = z.object({
  username: z.string().min(1, { message: "Username is required." }),
  password: z.string().min(1, { message: "Password is required." }),
});

type User = {
  username: string;
  password: string;
};

export default function LoginPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isParsing, setIsParsing] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setIsParsing(true);
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = e.target?.result;
          const workbook = XLSX.read(data, { type: "binary" });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];
          const json: any[] = XLSX.utils.sheet_to_json(worksheet);

          if (
            json.length > 0 &&
            'username' in json[0] &&
            'password' in json[0]
          ) {
            setUsers(json.map(row => ({
              username: row.username,
              password: String(row.password)
            })));
            toast({
              title: "File Loaded",
              description: `Successfully loaded ${json.length} user(s) from ${file.name}.`,
            });
          } else {
            setFileName(null);
            setUsers([]);
            toast({
              variant: "destructive",
              title: "Invalid File Format",
              description: "The Excel file must have 'username' and 'password' columns.",
            });
          }
        } catch (error) {
          setFileName(null);
          setUsers([]);
          toast({
            variant: "destructive",
            title: "Error Parsing File",
            description: "There was an error reading the file. Please ensure it is a valid Excel file.",
          });
        } finally {
          setIsParsing(false);
        }
      };
      reader.onerror = () => {
        setIsParsing(false);
        toast({
          variant: "destructive",
          title: "File Read Error",
          description: "Could not read the selected file.",
        });
      };
      reader.readAsBinaryString(file);
    }
  };

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Hardcoded admin check
    if (values.username === 'admin' && values.password === 'admin') {
      toast({
        title: "Login Successful",
        description: "Welcome, admin! Redirecting to your dashboard...",
        variant: 'default',
        className: "bg-accent text-accent-foreground border-accent-foreground/20"
      });
      sessionStorage.setItem("isLoggedIn", "true");
      sessionStorage.setItem("username", 'admin');
      router.push("/welcome");
      return;
    }

    if (users.length === 0) {
      toast({
        variant: "destructive",
        title: "No Credentials",
        description: "Please upload the Excel credentials file first.",
      });
      return;
    }

    const user = users.find(
      (u) => u.username === values.username && u.password === values.password
    );

    if (user) {
      toast({
        title: "Login Successful",
        description: "Redirecting to your dashboard...",
        variant: 'default',
        className: "bg-accent text-accent-foreground border-accent-foreground/20"
      });
      sessionStorage.setItem("isLoggedIn", "true");
      sessionStorage.setItem("username", user.username);
      router.push("/welcome");
    } else {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: "Invalid username or password.",
      });
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary text-primary-foreground rounded-full p-3 w-fit mb-4">
            <Sheet className="h-8 w-8" />
          </div>
          <CardTitle className="text-3xl font-bold font-headline">SheetCreds Login</CardTitle>
          <CardDescription>Use admin/admin or upload an Excel file with credentials to log in.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="file-upload">Credentials File (Optional)</Label>
            <div className="flex items-center space-x-2">
                <Input id="file-upload" type="file" accept=".xlsx, .xls" onChange={handleFileChange} className="hidden" disabled={isParsing} />
                <Label htmlFor="file-upload" className="w-full">
                    <Button asChild variant="outline" className="w-full cursor-pointer">
                        <div className="flex items-center justify-center">
                            <FileUp className="mr-2 h-4 w-4" />
                            <span>{fileName || "Select .xlsx file"}</span>
                        </div>
                    </Button>
                </Label>
            </div>
            {isParsing && <p className="text-sm text-muted-foreground animate-pulse">Parsing file...</p>}
          </div>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Username</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your username" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="Enter your password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <Button type="submit" className="w-full" disabled={isParsing || form.formState.isSubmitting}>
                <LogIn className="mr-2 h-4 w-4" />
                Login
              </Button>
            </form>
          </Form>
        </CardContent>
        <CardFooter>
            <p className="text-xs text-muted-foreground text-center w-full">
                Your credentials are processed entirely on your device.
            </p>
        </CardFooter>
      </Card>
    </main>
  );
}
