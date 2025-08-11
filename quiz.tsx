import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useLocation } from "wouter";
import { Brain, ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useTranslation } from 'react-i18next';

const INTERESTS = [
  "Philosophy", "Books", "Coffee", "Travel", "Music", "Art", "Technology", "Science",
  "Movies", "Photography", "Cooking", "Fitness", "Nature", "Gaming", "Dancing", "Writing",
  "Meditation", "Hiking", "Psychology", "History", "Languages", "Volunteering", "Sports", "Fashion"
];

const formSchema = z.object({
  anonymousName: z.string().min(3, "Name must be at least 3 characters"),
  bio: z.string().min(50, "Bio must be at least 50 characters").max(500, "Bio must be under 500 characters"),
  age: z.number().min(18, "Must be at least 18").max(100, "Must be under 100"),
  location: z.string().min(2, "Location required"),
  interests: z.array(z.string()).min(3, "Select at least 3 interests").max(10, "Select at most 10 interests"),
  personalityData: z.object({
    extroversion: z.string(),
    openness: z.string(),
    conscientiousness: z.string(),
    agreeableness: z.string(),
    neuroticism: z.string(),
    values: z.array(z.string()),
    lifestyle: z.array(z.string()),
  }),
});

type FormData = z.infer<typeof formSchema>;

// STEPS will be dynamic based on translation
const getSteps = (t: any) => [
  { title: t('quiz.steps.basicInfo.title'), description: t('quiz.steps.basicInfo.description') },
  { title: t('quiz.steps.interests.title'), description: t('quiz.steps.interests.description') },
  { title: t('quiz.steps.personality.title'), description: t('quiz.steps.personality.description') },
  { title: t('quiz.steps.valuesLifestyle.title'), description: t('quiz.steps.valuesLifestyle.description') },
];

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();
  const { t } = useTranslation();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      anonymousName: "",
      bio: "",
      age: 18,
      location: "",
      interests: [],
      personalityData: {
        extroversion: "",
        openness: "",
        conscientiousness: "",
        agreeableness: "",
        neuroticism: "",
        values: [],
        lifestyle: [],
      },
    },
  });

  const updateProfileMutation = useMutation({
    mutationFn: async (data: FormData) => {
      return await apiRequest("PATCH", "/api/profile", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      toast({
        title: t('messages.profileCreated'),
        description: t('messages.profileCreatedDescription'),
      });
      setLocation("/");
    },
    onError: (error) => {
      toast({
        title: t('messages.error'),
        description: t('messages.failedToCreateProfile'),
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    data.interests = selectedInterests;
    updateProfileMutation.mutate(data);
  };

  const STEPS = getSteps(t);
  const nextStep = () => setStep(Math.min(step + 1, STEPS.length - 1));
  const prevStep = () => setStep(Math.max(step - 1, 0));

  const toggleInterest = (interest: string) => {
    setSelectedInterests(prev => {
      if (prev.includes(interest)) {
        return prev.filter(i => i !== interest);
      } else if (prev.length < 10) {
        return [...prev, interest];
      }
      return prev;
    });
  };

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <nav className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <h1 className="text-2xl font-bold text-primary flex items-center">
              <Brain className="w-8 h-8 mr-3 divad-pulse" />
              DIVAD {t('quiz.title')}
            </h1>
          </div>
        </nav>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-slate-900">{STEPS[step].title}</h2>
            <span className="text-sm text-connectmind-neutral">
              Step {step + 1} of {STEPS.length}
            </span>
          </div>
          <Progress value={progress} className="mb-2" />
          <p className="text-connectmind-neutral">{STEPS[step].description}</p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <Card>
              <CardContent className="p-6">
                {/* Step 0: Basic Info */}
                {step === 0 && (
                  <div className="space-y-6">
                    <FormField
                      control={form.control}
                      name="anonymousName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Anonymous Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g., MysteryReader, BookwormPhilosopher"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="bio"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Bio</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell us about yourself, your interests, and what you're looking for in connections..."
                              className="min-h-[120px]"
                              {...field}
                            />
                          </FormControl>
                          <div className="text-xs text-connectmind-neutral">
                            {field.value?.length || 0}/500 characters
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="age"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Age</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                {...field}
                                onChange={e => field.onChange(parseInt(e.target.value))}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="location"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Location (General)</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., New York, London" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                )}

                {/* Step 1: Interests */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Select Your Interests</h3>
                      <p className="text-connectmind-neutral mb-4">
                        Choose 3-10 interests that best represent you ({selectedInterests.length}/10)
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {INTERESTS.map((interest) => (
                          <Badge
                            key={interest}
                            variant={selectedInterests.includes(interest) ? "default" : "outline"}
                            className={`cursor-pointer transition-colors ${
                              selectedInterests.includes(interest)
                                ? "bg-connectmind-primary hover:bg-connectmind-primary/80"
                                : "hover:bg-connectmind-primary/10"
                            }`}
                            onClick={() => toggleInterest(interest)}
                          >
                            {selectedInterests.includes(interest) && (
                              <Check className="w-3 h-3 mr-1" />
                            )}
                            {interest}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Personality */}
                {step === 2 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold">Personality Traits</h3>
                    
                    <FormField
                      control={form.control}
                      name="personalityData.extroversion"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>How would you describe your social energy?</FormLabel>
                          <FormControl>
                            <RadioGroup onValueChange={field.onChange} value={field.value}>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="introverted" id="introverted" />
                                <Label htmlFor="introverted">Introverted - I prefer smaller groups and quieter settings</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="balanced" id="balanced" />
                                <Label htmlFor="balanced">Balanced - I enjoy both social and quiet time</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="extroverted" id="extroverted" />
                                <Label htmlFor="extroverted">Extroverted - I thrive in social situations and large groups</Label>
                              </div>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="personalityData.openness"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>How open are you to new experiences?</FormLabel>
                          <FormControl>
                            <RadioGroup onValueChange={field.onChange} value={field.value}>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="traditional" id="traditional" />
                                <Label htmlFor="traditional">I prefer familiar experiences and routines</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="moderate" id="moderate" />
                                <Label htmlFor="moderate">I enjoy some new experiences while keeping routines</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="adventurous" id="adventurous" />
                                <Label htmlFor="adventurous">I actively seek new and creative experiences</Label>
                              </div>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="personalityData.conscientiousness"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>How organized and disciplined are you?</FormLabel>
                          <FormControl>
                            <RadioGroup onValueChange={field.onChange} value={field.value}>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="flexible" id="flexible" />
                                <Label htmlFor="flexible">I'm spontaneous and go with the flow</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="balanced" id="conscientiousness-balanced" />
                                <Label htmlFor="conscientiousness-balanced">I balance planning with spontaneity</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="organized" id="organized" />
                                <Label htmlFor="organized">I'm highly organized and goal-oriented</Label>
                              </div>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                {/* Step 3: Values & Lifestyle */}
                {step === 3 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Your Values</h3>
                      <p className="text-connectmind-neutral mb-4">What's most important to you?</p>
                      <div className="grid grid-cols-2 gap-4">
                        {[
                          "Family", "Career", "Adventure", "Stability", "Creativity", "Health",
                          "Community", "Learning", "Spirituality", "Independence"
                        ].map((value) => (
                          <div key={value} className="flex items-center space-x-2">
                            <Checkbox
                              id={value}
                              onCheckedChange={(checked) => {
                                const currentValues = form.getValues("personalityData.values") || [];
                                if (checked) {
                                  form.setValue("personalityData.values", [...currentValues, value]);
                                } else {
                                  form.setValue("personalityData.values", currentValues.filter(v => v !== value));
                                }
                              }}
                            />
                            <Label htmlFor={value}>{value}</Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-4">Lifestyle</h3>
                      <p className="text-connectmind-neutral mb-4">How do you like to spend your time?</p>
                      <div className="grid grid-cols-2 gap-4">
                        {[
                          "Early Bird", "Night Owl", "Active Lifestyle", "Homebody",
                          "Social Butterfly", "Deep Conversations", "Casual Dining", "Fine Dining"
                        ].map((lifestyle) => (
                          <div key={lifestyle} className="flex items-center space-x-2">
                            <Checkbox
                              id={lifestyle}
                              onCheckedChange={(checked) => {
                                const currentLifestyle = form.getValues("personalityData.lifestyle") || [];
                                if (checked) {
                                  form.setValue("personalityData.lifestyle", [...currentLifestyle, lifestyle]);
                                } else {
                                  form.setValue("personalityData.lifestyle", currentLifestyle.filter(l => l !== lifestyle));
                                }
                              }}
                            />
                            <Label htmlFor={lifestyle}>{lifestyle}</Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex justify-between">
              <Button
                type="button"
                variant="outline"
                onClick={prevStep}
                disabled={step === 0}
                className="flex items-center"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              {step < STEPS.length - 1 ? (
                <Button
                  type="button"
                  onClick={nextStep}
                  className="bg-connectmind-primary hover:bg-connectmind-primary/80 flex items-center"
                >
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  type="submit"
                  className="bg-connectmind-primary hover:bg-connectmind-primary/80 flex items-center"
                  disabled={updateProfileMutation.isPending}
                >
                  {updateProfileMutation.isPending ? "Creating Profile..." : "Complete Profile"}
                  <Check className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
