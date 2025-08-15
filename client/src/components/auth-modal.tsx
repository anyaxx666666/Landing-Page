import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useAuth } from "@/hooks/use-auth";
import { insertUserSchema, loginSchema, type InsertUser, type LoginUser } from "@shared/schema";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode: "login" | "register";
}

export function AuthModal({ isOpen, onClose, initialMode }: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const { login, register, isLoading } = useAuth();

  const loginForm = useForm<LoginUser>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const registerForm = useForm<InsertUser>({
    resolver: zodResolver(insertUserSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      targetScore: "",
    },
  });

  const onLoginSubmit = async (data: LoginUser) => {
    try {
      await login(data);
      onClose();
    } catch (error) {
      // Error handling is done in the useAuth hook
    }
  };

  const onRegisterSubmit = async (data: InsertUser) => {
    try {
      await register(data);
      onClose();
    } catch (error) {
      // Error handling is done in the useAuth hook
    }
  };

  const switchMode = (newMode: "login" | "register") => {
    setMode(newMode);
    loginForm.reset();
    registerForm.reset();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="glassmorphism dark:glassmorphism-dark border-none max-w-md cosmic-glow">
        <DialogHeader>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-black dark:hover:text-white"
            data-testid="button-close-auth"
          >
            <X className="h-6 w-6" />
          </Button>
        </DialogHeader>

        {mode === "login" ? (
          <div className="space-y-6">
            <h2 className="text-2xl font-display font-bold text-center text-black dark:text-white">
              Welcome Back, Space Explorer
            </h2>
            <Form {...loginForm}>
              <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-4">
                <FormField
                  control={loginForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-black dark:text-white">Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="Enter your email"
                          className="glassmorphism dark:glassmorphism-dark border-0 focus:ring-2 focus:ring-cosmic-500 text-black dark:text-white placeholder:text-gray-400"
                          data-testid="input-login-email"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={loginForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-black dark:text-white">Password</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="Enter your password"
                          className="glassmorphism dark:glassmorphism-dark border-0 focus:ring-2 focus:ring-cosmic-500 text-black dark:text-white placeholder:text-gray-400"
                          data-testid="input-login-password"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-gradient-to-r from-cosmic-600 to-cosmic-700 hover:from-cosmic-700 hover:to-cosmic-800 text-white font-semibold cosmic-glow-hover h-auto"
                  data-testid="button-submit-login"
                >
                  {isLoading ? "Launching..." : "Launch Into Dashboard"}
                </Button>
              </form>
            </Form>

            <div className="text-center">
              <p className="text-black dark:text-gray-300">New to the cosmic journey?</p>
              <Button
                variant="link"
                onClick={() => switchMode("register")}
                className="text-cosmic-400 hover:text-cosmic-300 font-medium p-0"
                data-testid="button-switch-to-register"
              >
                Register here
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <h2 className="text-2xl font-display font-bold text-center text-black dark:text-white">
              Begin Your Cosmic Journey
            </h2>
            <Form {...registerForm}>
              <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={registerForm.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-black dark:text-white">First Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="First name"
                            className="glassmorphism dark:glassmorphism-dark border-0 focus:ring-2 focus:ring-cosmic-500 text-black dark:text-white placeholder:text-gray-400"
                            data-testid="input-register-first-name"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={registerForm.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-black dark:text-white">Last Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Last name"
                            className="glassmorphism dark:glassmorphism-dark border-0 focus:ring-2 focus:ring-cosmic-500 text-black dark:text-white placeholder:text-gray-400"
                            data-testid="input-register-last-name"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={registerForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-black dark:text-white">Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="Enter your email"
                          className="glassmorphism dark:glassmorphism-dark border-0 focus:ring-2 focus:ring-cosmic-500 text-black dark:text-white placeholder:text-gray-400"
                          data-testid="input-register-email"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={registerForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-black dark:text-white">Password</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="Create a password"
                          className="glassmorphism dark:glassmorphism-dark border-0 focus:ring-2 focus:ring-cosmic-500 text-black dark:text-white placeholder:text-gray-400"
                          data-testid="input-register-password"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={registerForm.control}
                  name="targetScore"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-black dark:text-white">Target Score</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger 
                            className="glassmorphism dark:glassmorphism-dark border-0 focus:ring-2 focus:ring-cosmic-500 text-white"
                            data-testid="select-register-target-score"
                          >
                            <SelectValue placeholder="Select your target GMAT score" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="600-650">600-650</SelectItem>
                          <SelectItem value="650-700">650-700</SelectItem>
                          <SelectItem value="700-750">700-750</SelectItem>
                          <SelectItem value="750+">750+</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-gradient-to-r from-nebula-600 to-nebula-700 hover:from-nebula-700 hover:to-nebula-800 text-white font-semibold cosmic-glow-hover h-auto"
                  data-testid="button-submit-register"
                >
                  {isLoading ? "Joining..." : "Join the Cosmic Academy"}
                </Button>
              </form>
            </Form>

            <div className="text-center">
              <p className="text-black dark:text-gray-300">Already exploring the cosmos?</p>
              <Button
                variant="link"
                onClick={() => switchMode("login")}
                className="text-nebula-400 hover:text-nebula-300 font-medium p-0"
                data-testid="button-switch-to-login"
              >
                Login here
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
