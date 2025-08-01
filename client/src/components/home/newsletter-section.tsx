import { useState } from "react";
import { motion } from "framer-motion";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertNewsletterSchema } from "@shared/schema";
import { fadeInUp } from "@/lib/animations";

export default function NewsletterSection() {
  const { toast } = useToast();
  const [consent, setConsent] = useState(false);
  
  const form = useForm({
    resolver: zodResolver(insertNewsletterSchema),
    defaultValues: {
      email: "",
    },
  });

  const newsletterMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/newsletter", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Successfully subscribed!",
        description: "Thank you for subscribing to our newsletter.",
      });
      form.reset();
      setConsent(false);
    },
    onError: (error: any) => {
      toast({
        title: "Subscription failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: any) => {
    if (!consent) {
      toast({
        title: "Consent required",
        description: "Please agree to subscribe to our newsletter.",
        variant: "destructive",
      });
      return;
    }
    newsletterMutation.mutate(data);
  };

  return (
    <section className="py-20 voice-blue-gradient">
      <motion.div 
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        {...fadeInUp}
      >
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
          Subscribe to our newsletter to get all the updates and news about Voice Flow
        </h2>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-md mx-auto mt-8">
            <div className="flex flex-col sm:flex-row gap-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Input 
                        type="email" 
                        placeholder="Enter your email here*" 
                        className="px-6 py-4 text-gray-900 placeholder-gray-500 focus:ring-4 focus:ring-white focus:ring-opacity-20"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-200" />
                  </FormItem>
                )}
              />
              <Button 
                type="submit" 
                className="bg-white text-primary px-8 py-4 font-semibold hover:bg-gray-100 transition-colors"
                disabled={newsletterMutation.isPending}
              >
                {newsletterMutation.isPending ? "Subscribing..." : "Subscribe"}
              </Button>
            </div>
            <div className="flex items-center justify-center mt-4 text-white">
              <Checkbox 
                id="newsletter-consent" 
                checked={consent}
                onCheckedChange={(checked) => setConsent(checked === true)}
                className="mr-2 border-white data-[state=checked]:bg-white data-[state=checked]:text-primary" 
              />
              <label htmlFor="newsletter-consent" className="text-sm cursor-pointer">
                Yes, subscribe me to your newsletter.*
              </label>
            </div>
          </form>
        </Form>
      </motion.div>
    </section>
  );
}
