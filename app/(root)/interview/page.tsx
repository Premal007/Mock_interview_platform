"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { getCurrentUser } from "@/lib/actions/auth.action";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";

const formSchema = z.object({
  role: z.string().min(2, {
    message: "Role must be at least 2 characters.",
  }),
  type: z.string().min(2, {
    message: "Type must be at least 2 characters.",
  }),
  level: z.string().min(2, {
    message: "Level must be at least 2 characters.",
  }),
  techstack: z.string().min(2, {
    message: "Tech stack must be at least 2 characters.",
  }),
  amount: z.coerce.number().min(1).max(10),
});

const InterviewGenerationPage = () => {
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      const user = await getCurrentUser();
      setUserId(user?.id ?? null);
    };
    fetchUser();
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      role: "",
      type: "technical",
      level: "junior",
      techstack: "",
      amount: 5,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!userId) {
      toast.error("You must be logged in to create an interview.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/vapi/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          userid: userId,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        toast.success("Interview created successfully!");
        router.push(`/interview/${result.interviewId}`);
      } else {
        toast.error("Failed to create interview.", {
          description: result.error || "An unknown error occurred.",
        });
      }
    } catch (error) {
      toast.error("Failed to create interview.", {
        description: "An unexpected error occurred.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <h3 className="text-2xl font-bold mb-4">Generate New Interview</h3>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="role"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Job Role</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Software Engineer" {...field} />
                </FormControl>
                <FormDescription>
                  The role you are interviewing for.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Interview Type</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., technical" {...field} />
                </FormControl>
                <FormDescription>
                  Focus of the interview, e.g., 'technical' or 'behavioural'.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="level"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Experience Level</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., junior" {...field} />
                </FormControl>
                <FormDescription>
                  e.g., 'entry-level', 'junior', 'mid-level', 'senior'.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="techstack"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tech Stack</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g., React, Node.js, TypeScript"
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  Comma-separated list of technologies.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Number of Questions</FormLabel>
                <FormControl>
                  <Input type="number" min="1" max="10" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Generating..." : "Generate Interview"}
          </Button>
        </form>
      </Form>
      <Toaster />
    </>
  );
};

export default InterviewGenerationPage;