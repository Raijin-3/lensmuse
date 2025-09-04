"use client";

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { aiStyleMatcher, type AIStyleMatcherOutput } from '@/ai/flows/ai-style-matcher';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Loader2, Upload, CheckCircle, XCircle } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  clientDescription: z.string().min(20, {
    message: "Please describe your desired style in at least 20 characters.",
  }),
  inspirationPhoto: z
    .custom<FileList>()
    .refine((files) => files?.length === 1, "Please upload one inspiration photo.")
    .refine((files) => files?.[0]?.type.startsWith("image/"), "Only image files are accepted.")
    .refine((files) => files?.[0]?.size <= 5 * 1024 * 1024, "Image must be less than 5MB."),
});

type FormValues = z.infer<typeof formSchema>;

export default function StyleMatcher() {
  const [result, setResult] = useState<AIStyleMatcherOutput | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      clientDescription: "",
    },
  });

  const { isSubmitting } = form.formState;

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  };

  const toBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setResult(null);
    try {
      const inspirationPhotoDataUri = await toBase64(data.inspirationPhoto[0]);
      const aiResponse = await aiStyleMatcher({
        clientDescription: data.clientDescription,
        inspirationPhotoDataUri,
      });
      setResult(aiResponse);
    } catch (error) {
      console.error("AI Style Matcher Error:", error);
      toast({
        variant: "destructive",
        title: "An unexpected error occurred.",
        description: "Please try again later or contact support.",
      });
    }
  };

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardContent className="p-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid md:grid-cols-2 gap-8 items-start">
            <div className="space-y-6">
              <FormField
                control={form.control}
                name="inspirationPhoto"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Inspiration Photo</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          id="inspiration-photo-input"
                          onChange={(e) => {
                            field.onChange(e.target.files);
                            handleFileChange(e);
                          }}
                        />
                        <label
                          htmlFor="inspiration-photo-input"
                          className="cursor-pointer border-2 border-dashed border-muted-foreground/50 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-accent transition-colors aspect-video"
                        >
                          {preview ? (
                            <Image src={preview} alt="Inspiration preview" width={300} height={168} className="max-h-full w-auto object-contain rounded-md" />
                          ) : (
                            <>
                              <Upload className="h-10 w-10 text-muted-foreground mb-2" />
                              <p className="font-semibold">Click to upload a photo</p>
                              <p className="text-xs text-muted-foreground">PNG, JPG, WEBP up to 5MB</p>
                            </>
                          )}
                        </label>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="clientDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Describe your desired style</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'I love a moody, cinematic style with warm tones and a lot of natural light...'"
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isSubmitting ? 'Analyzing...' : 'Match My Style'}
              </Button>
            </div>
            
            <div className="h-full flex items-center justify-center pt-8 md:pt-0">
              {result ? (
                <Alert variant={result.isMatch ? 'default' : 'destructive'} className="bg-background">
                   {result.isMatch ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                  <AlertTitle className="font-headline text-xl">
                    {result.isMatch ? "It's a Match!" : "Not a Perfect Match"}
                  </AlertTitle>
                  <AlertDescription>
                    {result.reason}
                  </AlertDescription>
                </Alert>
              ) : (
                 <div className="text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg h-full flex flex-col justify-center items-center">
                    <p className="font-semibold">Your AI analysis will appear here.</p>
                    <p className="text-sm">We're excited to see your inspiration!</p>
                 </div>
              )}
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
