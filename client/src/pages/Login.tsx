import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Cloud, Lock, ArrowLeft, KeyRound } from "lucide-react";
import { motion } from "framer-motion";

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

export default function Login() {
  const { login, isLoggingIn, user } = useAuth();
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("form");

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  // Redirect if already logged in
  if (user) {
    setLocation("/dashboard");
    return null;
  }

  async function onSubmit(values: z.infer<typeof loginSchema>) {
    try {
      await login(values);
      setLocation("/dashboard");
    } catch (error) {
      // Toast handled by hook
    }
  }

  const demoUsers = [
    { role: "Academics", user: "academics_user", pass: "pass", color: "bg-purple-100 text-purple-700" },
    { role: "Exams", user: "exams_user", pass: "pass", color: "bg-orange-100 text-orange-700" },
    { role: "Finance", user: "finance_user", pass: "pass", color: "bg-emerald-100 text-emerald-700" },
    { role: "Admin", user: "admin_user", pass: "pass", color: "bg-slate-100 text-slate-700" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-blue-200/40 rounded-full blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-cyan-200/40 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="mb-8 text-center">
          <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-4 text-primary">
            <Cloud className="w-8 h-8" />
          </div>
          <h1 className="font-display font-bold text-2xl text-gray-900">Welcome Back</h1>
          <p className="text-gray-500">Sign in to access your secure department portal</p>
        </div>

        <Card className="border-border/50 shadow-xl bg-white/80 backdrop-blur-xl">
          <CardHeader>
            <CardTitle>Authentication</CardTitle>
            <CardDescription>Enter your credentials to verify identity</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Username</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Enter your username" 
                          {...field} 
                          className="bg-white/50"
                        />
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
                        <Input 
                          type="password" 
                          placeholder="••••••••" 
                          {...field} 
                          className="bg-white/50"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button 
                  type="submit" 
                  className="w-full h-11 text-base shadow-lg shadow-primary/25"
                  disabled={isLoggingIn}
                >
                  {isLoggingIn ? "Verifying..." : "Sign In"}
                </Button>
              </form>
            </Form>

            <div className="mt-8">
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                <KeyRound className="w-3 h-3" /> Demo Credentials
              </div>
              <div className="grid grid-cols-2 gap-2">
                {demoUsers.map((demo) => (
                  <div 
                    key={demo.role}
                    onClick={() => {
                      form.setValue("username", demo.user);
                      form.setValue("password", demo.pass);
                    }}
                    className={`
                      p-2 rounded-lg text-xs font-medium cursor-pointer transition-all hover:scale-105 active:scale-95
                      border border-transparent hover:border-black/5
                      ${demo.color}
                    `}
                  >
                    <div className="font-bold">{demo.role}</div>
                    <div className="opacity-80 font-mono mt-0.5">{demo.user}</div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <Button variant="link" onClick={() => setLocation("/")} className="text-muted-foreground gap-2">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
