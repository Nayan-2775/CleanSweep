import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export const metadata = {
  title: 'Pricing Plans - CleanSweep Home Services',
  description: 'Find the perfect plan for your home cleaning, maintenance, or improvement needs with CleanSweep Home Services. Transparent pricing and exceptional value.',
};

const pricingPlans = [
  {
    name: 'Standard Clean',
    price: '$129',
    frequency: 'Per Visit',
    features: [
      'General dusting & wiping',
      'Vacuuming & mopping floors',
      'Kitchen surfaces & sink',
      'Bathroom sanitization',
      'Ideal for regular upkeep',
    ],
    popular: true, // Keep one popular for visual balance
    cta: 'Book Standard Clean',
    planId: 'Standard Clean'
  },
  {
    name: 'Deep Clean',
    price: '$249',
    frequency: 'Per Visit',
    features: [
      'All Standard Clean features',
      'Inside oven & refrigerator',
      'Baseboards & window sills',
      'Detailed grout cleaning',
      'Perfect for a thorough refresh',
    ],
    popular: false,
    cta: 'Book Deep Clean',
    planId: 'Deep Clean'
  },
  {
    name: 'Commercial Clean',
    price: 'Custom',
    frequency: 'Tailored to Your Needs',
    features: [
      'Customized cleaning schedule',
      'Office & common area cleaning',
      'Restroom sanitization',
      'Scalable for any business size',
    ],
    popular: false,
    cta: 'Get a Commercial Quote',
    planId: 'Commercial Cleaning'
  },
  {
    name: 'Painting Services',
    price: 'Custom',
    frequency: 'Per Project',
    features: [
      'Interior & exterior painting',
      'Surface preparation',
      'Trim and detail work',
      'Color consultation available',
    ],
    popular: false,
    cta: 'Quote for Painting',
    planId: 'Painting Services'
  },
  {
    name: 'Plumbing Services',
    price: 'Custom',
    frequency: 'Per Job',
    features: [
      'Leak repairs, fixture installation',
      'Drain cleaning, pipe repair',
      'Emergency services option',
      'Experienced plumbers',
    ],
    popular: false,
    cta: 'Quote for Plumbing',
    planId: 'Plumbing Services'
  },
  {
    name: 'Handyman Services', // Broader category for Tiles & Room Shifting
    price: 'Custom',
    frequency: 'Per Project/Hour',
    features: [
      'Tiles fitting & repair',
      'Room shifting & furniture assembly',
      'General repairs & installations',
      'Custom home tasks',
    ],
    popular: false,
    cta: 'Quote for Handyman Tasks',
    planId: 'Custom Cleaning' // Maps to Custom Cleaning in booking form for now or a new one
  },
];

export default function PricingPage() {
  return (
    <div className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <section className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-4">Our Pricing Plans</h1>
          <p className="text-lg sm:text-xl text-foreground/80 max-w-3xl mx-auto">
            Transparent and competitive pricing for all your home service needs. Choose a plan or contact us for a custom quote.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {pricingPlans.map((plan) => (
            <Card 
              key={plan.name} 
              className={`flex flex-col rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 ${plan.popular ? 'border-2 border-primary relative' : ''}`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 text-sm font-semibold rounded-full shadow-md">
                  Most Popular
                </div>
              )}
              <CardHeader className="text-center pt-10">
                <CardTitle className="text-2xl font-bold text-foreground mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-4xl font-extrabold text-primary mb-1">{plan.price}</CardDescription>
                <p className="text-sm text-foreground/70">{plan.frequency}</p>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-foreground/80">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button size="lg" asChild className="w-full rounded-md shadow-md hover:shadow-lg transition-shadow">
                  <Link href={`/book-now?plan=${encodeURIComponent(plan.planId)}`}>{plan.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </section>

        <section className="mt-20 py-12 bg-secondary/10 rounded-xl text-center">
           <h2 className="text-3xl font-semibold text-foreground mb-6">Need a Custom Solution?</h2>
           <p className="text-lg text-foreground/70 max-w-xl mx-auto mb-8">
             Every space and project is unique. If our standard plans don't quite fit, contact us for a personalized quote tailored to your specific requirements.
           </p>
           <Button size="xl" variant="outline" asChild className="rounded-full text-lg px-10 py-6 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 border-primary text-primary hover:bg-primary/10">
             <Link href="/contact">Request a Custom Quote</Link>
           </Button>
        </section>

        <section className="mt-20 text-center">
          <h2 className="text-3xl font-semibold text-foreground mb-6">Frequently Asked Questions</h2>
          <div className="max-w-2xl mx-auto text-left space-y-4">
            <div>
              <h3 className="font-semibold text-lg text-foreground">What's included in a standard clean?</h3>
              <p className="text-foreground/70 text-sm">Our standard clean covers all essential areas: dusting, wiping surfaces, vacuuming/mopping, kitchen (countertops, sink, exterior appliances), and bathroom sanitization.</p>
            </div>
             <div>
              <h3 className="font-semibold text-lg text-foreground">Do you provide supplies for all services?</h3>
              <p className="text-foreground/70 text-sm">For cleaning, we bring our own high-quality, eco-friendly supplies. For other services like painting or plumbing, materials can be discussed and included in the quote or provided by you.</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg text-foreground">How do I pay for the service?</h3>
              <p className="text-foreground/70 text-sm">We accept various payment methods, including major credit cards and online payments. Payment terms will be discussed and confirmed before service commencement.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
