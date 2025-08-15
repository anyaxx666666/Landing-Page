import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertContactSchema, type InsertContact } from "@shared/schema";

interface ContactSectionProps {
  onAuthToggle: (mode: "register") => void;
}

export function ContactSection({ onAuthToggle }: ContactSectionProps) {
  const { toast } = useToast();
  
  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: "",
      email: "",
      targetScore: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Message sent!",
        description: data.message,
      });
      form.reset();
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to send message",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContact) => {
    contactMutation.mutate(data);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      value: "contact@gmatrecipe.com",
      bgGradient: "from-cosmic-500 to-cosmic-600"
    },
    {
      icon: Phone,
      title: "Call Us", 
      value: "+1 (555) 123-GMAT",
      bgGradient: "from-nebula-500 to-nebula-600"
    },
    {
      icon: Clock,
      title: "Office Hours",
      value: "Mon-Fri: 9AM-8PM EST",
      bgGradient: "from-yellow-500 to-yellow-600"
    }
  ];

  return (
    <section id="contact" className="relative section-min-height py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-display font-bold mb-6 cosmic-glow text-black dark:text-white">
            Launch Your Journey
          </h2>
          <p className="text-xl text-black dark:text-gray-300 max-w-3xl mx-auto">
            Ready to begin your GMAT preparation? Get in touch with our cosmic learning experts
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="glassmorphism dark:glassmorphism-dark p-8 rounded-2xl cosmic-glow-hover">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-black dark:text-white">Full Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter your full name"
                          className="glassmorphism dark:glassmorphism-dark border-0 focus:ring-2 focus:ring-cosmic-500 text-black dark:text-white placeholder:text-gray-400"
                          data-testid="input-name"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-black dark:text-white">Email Address</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="Enter your email"
                          className="glassmorphism dark:glassmorphism-dark border-0 focus:ring-2 focus:ring-cosmic-500 text-black dark:text-white placeholder:text-gray-400"
                          data-testid="input-email"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="targetScore"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-black dark:text-white">Target GMAT Score</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger 
                            className="glassmorphism dark:glassmorphism-dark border-0 focus:ring-2 focus:ring-cosmic-500 text-white"
                            data-testid="select-target-score"
                          >
                            <SelectValue placeholder="Select your target score" />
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

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-black dark:text-white">Message</FormLabel>
                      <FormControl>
                        <Textarea
                          rows={4}
                          placeholder="Tell us about your GMAT goals..."
                          className="glassmorphism dark:glassmorphism-dark border-0 focus:ring-2 focus:ring-cosmic-500 text-black dark:text-white placeholder:text-gray-400"
                          data-testid="textarea-message"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={contactMutation.isPending}
                  className="w-full py-4 bg-gradient-to-r from-cosmic-600 to-cosmic-700 hover:from-cosmic-700 hover:to-cosmic-800 text-white font-semibold cosmic-glow-hover h-auto"
                  data-testid="button-send-message"
                >
                  {contactMutation.isPending ? "Sending..." : "Send Message to Mission Control"}
                </Button>
              </form>
            </Form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="glassmorphism dark:glassmorphism-dark p-8 rounded-2xl cosmic-glow-hover">
              <h3 className="text-2xl font-display font-bold mb-6 text-black dark:text-white">
                Get in Touch
              </h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <div key={index} className="flex items-start space-x-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${info.bgGradient} rounded-lg flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1 text-black dark:text-white">
                          {info.title}
                        </h4>
                        <p className="text-black dark:text-gray-300">{info.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="glassmorphism dark:glassmorphism-dark p-8 rounded-2xl cosmic-glow-hover">
              <h3 className="text-xl font-display font-bold mb-4 text-black dark:text-white">
                Start Your Free Consultation
              </h3>
              <p className="text-black dark:text-gray-300 mb-6">
                Book a free 30-minute consultation with our GMAT experts to create your personalized study plan.
              </p>
              <Button
                onClick={() => onAuthToggle("register")}
                className="w-full py-3 bg-gradient-to-r from-nebula-600 to-nebula-700 hover:from-nebula-700 hover:to-nebula-800 text-white font-semibold cosmic-glow-hover h-auto"
                data-testid="button-schedule-consultation"
              >
                Schedule Free Consultation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
