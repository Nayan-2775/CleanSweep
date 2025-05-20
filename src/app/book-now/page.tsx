"use client";

import { useState, useEffect } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { CalendarIcon, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useSearchParams } from 'next/navigation';
import { cn } from '@/lib/utils';


export const metadata = {
  title: 'Book Your Cleaning - CleanSweep Services',
  description: 'Schedule your professional cleaning service with CleanSweep easily online.',
};

const bookingFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  phone: z.string().min(10, "Phone number must be at least 10 digits."),
  address: z.string().min(5, "Address is required."),
  serviceType: z.string().min(1, "Please select a service type."),
  cleaningDate: z.date({ required_error: "Please select a date." }),
  cleaningTime: z.string().min(1, "Please select a time slot."),
  notes: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

const serviceTypes = [
  "Standard Clean",
  "Deep Clean",
  "Move-In/Move-Out Clean",
  "Commercial Cleaning",
  "Custom Cleaning"
];

const timeSlots = [
  "08:00 AM - 10:00 AM",
  "10:00 AM - 12:00 PM",
  "01:00 PM - 03:00 PM",
  "03:00 PM - 05:00 PM"
];

export default function BookNowPage() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get('service') || searchParams.get('plan') || '';

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      address: '',
      serviceType: preselectedService && serviceTypes.includes(preselectedService) ? preselectedService : (serviceTypes.find(s => s.toLowerCase().includes(preselectedService?.toLowerCase() || '')) || ''),
      cleaningDate: undefined,
      cleaningTime: '',
      notes: '',
    },
  });
  
  useEffect(() => {
    const plan = searchParams.get('plan');
    const service = searchParams.get('service');
    if (plan) {
      const matchedService = serviceTypes.find(st => plan.toLowerCase().includes(st.split(" ")[0].toLowerCase()));
      if (matchedService) form.setValue('serviceType', matchedService);
    } else if (service) {
       const matchedService = serviceTypes.find(st => service.toLowerCase().includes(st.split(" ")[0].toLowerCase()));
       if (matchedService) form.setValue('serviceType', matchedService);
    }
  }, [searchParams, form]);


  const onSubmit: SubmitHandler<BookingFormValues> = async (data) => {
    setIsLoading(true);
    // Simulate API call for booking
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log("Booking submitted:", data);
    toast({
      title: "Booking Confirmed (Simulation)!",
      description: `Thank you, ${data.name}! Your ${data.serviceType} for ${format(data.cleaningDate, "PPP")} at ${data.cleaningTime} is booked.`,
    });
    form.reset();
    setIsLoading(false);
  };
  
  return (
    <div className="py-12 md:py-20 bg-gradient-to-br from-primary/5 via-background to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <section className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-4">Book Your Cleaning Service</h1>
          <p className="text-lg sm:text-xl text-foreground/80 max-w-3xl mx-auto">
            Schedule your professional cleaning appointment with CleanSweep in just a few easy steps.
          </p>
        </section>

        <Card className="w-full max-w-2xl mx-auto shadow-xl rounded-xl">
          <CardHeader>
            <CardTitle className="text-2xl">Booking Details</CardTitle>
            <CardDescription>Please fill in the information below to schedule your cleaning.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" {...form.register('name')} className="mt-1 rounded-md shadow-sm" />
                  {form.formState.errors.name && <p className="text-sm text-destructive mt-1">{form.formState.errors.name.message}</p>}
                </div>
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" {...form.register('email')} className="mt-1 rounded-md shadow-sm" />
                  {form.formState.errors.email && <p className="text-sm text-destructive mt-1">{form.formState.errors.email.message}</p>}
                </div>
              </div>

              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" {...form.register('phone')} className="mt-1 rounded-md shadow-sm" />
                {form.formState.errors.phone && <p className="text-sm text-destructive mt-1">{form.formState.errors.phone.message}</p>}
              </div>

              <div>
                <Label htmlFor="address">Full Address (Street, City, Zip Code)</Label>
                <Input id="address" {...form.register('address')} className="mt-1 rounded-md shadow-sm" />
                {form.formState.errors.address && <p className="text-sm text-destructive mt-1">{form.formState.errors.address.message}</p>}
              </div>
              
              <div>
                <Label htmlFor="serviceType">Service Type</Label>
                <Select onValueChange={(value) => form.setValue('serviceType', value)} value={form.watch('serviceType')}>
                  <SelectTrigger id="serviceType" className="mt-1 rounded-md shadow-sm">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {serviceTypes.map(service => (
                      <SelectItem key={service} value={service}>{service}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {form.formState.errors.serviceType && <p className="text-sm text-destructive mt-1">{form.formState.errors.serviceType.message}</p>}
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="cleaningDate">Preferred Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full justify-start text-left font-normal mt-1 rounded-md shadow-sm",
                          !form.watch('cleaningDate') && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {form.watch('cleaningDate') ? format(form.watch('cleaningDate')!, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={form.watch('cleaningDate')}
                        onSelect={(date) => form.setValue('cleaningDate', date as Date)}
                        initialFocus
                        disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1))} // Disable past dates
                      />
                    </PopoverContent>
                  </Popover>
                  {form.formState.errors.cleaningDate && <p className="text-sm text-destructive mt-1">{form.formState.errors.cleaningDate.message}</p>}
                </div>
                <div>
                  <Label htmlFor="cleaningTime">Preferred Time Slot</Label>
                  <Select onValueChange={(value) => form.setValue('cleaningTime', value)} value={form.watch('cleaningTime')}>
                    <SelectTrigger id="cleaningTime" className="mt-1 rounded-md shadow-sm">
                      <SelectValue placeholder="Select a time slot" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map(slot => (
                        <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {form.formState.errors.cleaningTime && <p className="text-sm text-destructive mt-1">{form.formState.errors.cleaningTime.message}</p>}
                </div>
              </div>

              <div>
                <Label htmlFor="notes">Additional Notes (Optional)</Label>
                <Textarea id="notes" {...form.register('notes')} rows={3} className="mt-1 rounded-md shadow-sm" placeholder="Any specific instructions or requests? (e.g., focus on kitchen, pets in home)"/>
              </div>

              <Button type="submit" disabled={isLoading} className="w-full text-lg py-3 rounded-md shadow-md hover:shadow-lg transition-shadow">
                {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
                {isLoading ? 'Submitting Booking...' : 'Confirm Booking'}
              </Button>
            </form>
          </CardContent>
          <CardFooter>
             <p className="text-xs text-foreground/60 text-center w-full">
                We will contact you to confirm your appointment details and payment. By submitting this form, you agree to our terms of service.
             </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
