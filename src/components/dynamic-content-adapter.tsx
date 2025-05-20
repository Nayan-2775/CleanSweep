
"use client";

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { adaptContent, type AdaptContentInput } from '@/ai/flows/adapt-content';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  currentContent: z.string().min(20, "Content must be at least 20 characters."),
  userLocation: z.string().optional(),
  userProfileData: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const defaultContent = "Experience the joy of a sparkling clean home! Our professional cleaning services offer top-quality results, tailored to your needs. Book today and discover the difference! We have special offers for new customers this month.";

export default function DynamicContentAdapter() {
  const [adaptedContent, setAdaptedContent] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      currentContent: defaultContent,
      userLocation: '',
      userProfileData: '',
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setAdaptedContent(null);
    try {
      const result = await adaptContent(data as AdaptContentInput); // Cast needed as schema is slightly different
      setAdaptedContent(result.adaptedContent);
      toast({
        title: "Content Adapted!",
        description: "The AI has successfully tailored the content.",
      });
    } catch (error) {
      console.error("Error adapting content:", error);
      toast({
        title: "Error",
        description: "Failed to adapt content. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl rounded-xl">
      <CardHeader>
        <CardTitle>AI Content Personalization</CardTitle>
        <CardDescription>
          See how our AI can adapt marketing messages for different users.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <Label htmlFor="currentContent" className="font-semibold">Original Content</Label>
            <Textarea
              id="currentContent"
              {...form.register('currentContent')}
              rows={5}
              className="mt-1 rounded-md shadow-sm"
              placeholder="Enter the base content here..."
            />
            {form.formState.errors.currentContent && (
              <p className="text-sm text-destructive mt-1">{form.formState.errors.currentContent.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="userLocation" className="font-semibold">User Location (Optional)</Label>
            <Input
              id="userLocation"
              {...form.register('userLocation')}
              className="mt-1 rounded-md shadow-sm"
              placeholder="e.g., New York, London"
            />
          </div>

          <div>
            <Label htmlFor="userProfileData" className="font-semibold">User Profile Data (JSON, Optional)</Label>
            <Textarea
              id="userProfileData"
              {...form.register('userProfileData')}
              rows={3}
              className="mt-1 rounded-md shadow-sm"
              placeholder='e.g., { "interests": ["eco-friendly", "pets"], "age_group": "30-40" }'
            />
          </div>

          <Button type="submit" disabled={isLoading} className="w-full rounded-md shadow-md hover:shadow-lg transition-shadow">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Adapting...
              </>
            ) : (
              'Adapt Content with AI'
            )}
          </Button>
        </form>
      </CardContent>
      {adaptedContent && (
        <CardFooter className="flex-col items-start gap-2 pt-4 border-t">
           <h3 className="text-lg font-semibold text-primary">AI Adapted Content:</h3>
           <div className="p-4 bg-primary/10 rounded-md w-full text-foreground/90 whitespace-pre-wrap text-sm">
            {adaptedContent}
           </div>
        </CardFooter>
      )}
    </Card>
  );
}
