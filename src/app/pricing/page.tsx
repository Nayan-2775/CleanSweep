
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export const metadata = {
  title: 'Pricing Plans - CleanSweep Home Services',
  description: 'Find the perfect plan for your home cleaning, maintenance, or improvement needs with CleanSweep Home Services. Transparent pricing and exceptional value.',
};

interface PriceTier {
  size: string;
  price: string;
}

interface PricingPlan {
  name: string;
  price?: string; // For single price plans
  priceType: 'single' | 'tiered' | 'custom';
  tiers?: PriceTier[]; // For tiered price plans
  frequency: string;
  features: string[];
  popular: boolean;
  cta: string;
  planId: string; // Used for linking to book-now page
}

const pricingPlans: PricingPlan[] = [
  {
    name: 'Residential Cleaning', // Formerly Standard Clean
    priceType: 'tiered',
    tiers: [
      { size: '1 BHK', price: '$99' },
      { size: '2 BHK', price: '$149' },
      { size: '3 BHK', price: '$199' },
      { size: 'Villa / Larger', price: 'Custom Quote' },
    ],
    frequency: 'Per Visit',
    features: [
      'General dusting & wiping surfaces',
      'Vacuuming & mopping all floors',
      'Kitchen counters, sink, exterior appliances',
      'Bathroom sanitization (toilet, shower, sink)',
      'Ideal for regular home upkeep',
    ],
    popular: true,
    cta: 'Book Residential Clean',
    planId: 'Standard Clean' // Maps to serviceType "Standard Clean"
  },
  {
    name: 'Deep Clean',
    price: '$249',
    priceType: 'single',
    frequency: 'Per Visit',
    features: [
      'All Residential Clean features',
      'Inside oven & refrigerator cleaning',
      'Detailed baseboard & window sill cleaning',
      'Thorough grout cleaning in bathrooms',
      'Perfect for a comprehensive refresh',
    ],
    popular: false,
    cta: 'Book Deep Clean',
    planId: 'Deep Clean'
  },
  {
    name: 'Room Shifting',
    priceType: 'tiered',
    tiers: [
        { size: '1 BHK / Studio', price: '$79' },
        { size: '2 BHK Apartment', price: '$129' },
        { size: '3 BHK Apartment', price: '$179' },
        { size: 'Villa / Full House', price: 'Custom Quote' },
    ],
    frequency: 'Per Project',
    features: [
        'Careful furniture rearrangement',
        'Heavy item lifting & moving',
        'Within-home or local area shifting',
        'Basic assembly/disassembly included',
        'Protection for floors & furniture',
    ],
    popular: false,
    cta: 'Book Room Shifting',
    planId: 'Room Shifting'
  },
  {
    name: 'Commercial Clean',
    price: 'Custom',
    priceType: 'custom',
    frequency: 'Tailored to Your Needs',
    features: [
      'Customized cleaning schedule',
      'Office & common area cleaning',
      'Restroom sanitization & restocking',
      'Floor care & trash removal',
      'Scalable for any business size',
    ],
    popular: false,
    cta: 'Get a Commercial Quote',
    planId: 'Commercial Cleaning'
  },
  {
    name: 'Painting Services',
    price: 'Custom',
    priceType: 'custom',
    frequency: 'Per Project',
    features: [
      'Interior & exterior painting',
      'Detailed surface preparation',
      'Trim, door, and window painting',
      'Color consultation available',
      'High-quality paints used',
    ],
    popular: false,
    cta: 'Quote for Painting',
    planId: 'Painting Services'
  },
  {
    name: 'Plumbing Services',
    price: 'Custom',
    priceType: 'custom',
    frequency: 'Per Job',
    features: [
      'Leak repairs, fixture installation',
      'Drain cleaning, pipe repair',
      'Toilet & faucet services',
      'Emergency services option',
      'Experienced & certified plumbers',
    ],
    popular: false,
    cta: 'Quote for Plumbing',
    planId: 'Plumbing Services'
  },
  {
    name: 'Handyman Services',
    price: 'Custom',
    priceType: 'custom',
    frequency: 'Per Project/Hour',
    features: [
      'Tiles fitting & repair',
      'General home repairs & installations',
      'Fixture and fitting replacements',
      'Furniture assembly',
      'Custom home tasks - just ask!',
    ],
    popular: false,
    cta: 'Quote for Handyman Tasks',
    planId: 'Custom Cleaning' // Maps to generic custom booking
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
                <CardDescription className="text-4xl font-extrabold text-primary mb-1">
                  {plan.priceType === 'tiered' && plan.tiers ? plan.tiers[0].price.replace('Custom Quote', 'Quote') : plan.price}
                  {plan.priceType === 'tiered' && !plan.tiers?.[0].price.toLowerCase().includes('quote') && plan.tiers?.[0].price.startsWith('$') ? <span className="text-2xl font-semibold"> onwards</span> : ''}
                </CardDescription>
                <p className="text-sm text-foreground/70">{plan.frequency}</p>
              </CardHeader>
              <CardContent className="flex-grow">
                {plan.priceType === 'tiered' && plan.tiers && (
                  <>
                    <h4 className="text-md font-semibold mb-2 text-foreground">Pricing Tiers:</h4>
                    <ul className="space-y-1 mb-4 text-sm text-foreground/80">
                      {plan.tiers.map(tier => (
                        <li key={tier.size} className="flex justify-between">
                          <span>{tier.size}:</span>
                          <span className="font-medium">{tier.price}</span>
                        </li>
                      ))}
                    </ul>
                    {plan.features.length > 0 && <h4 className="text-md font-semibold mt-3 mb-2 text-foreground">Service Includes:</h4>}
                  </>
                )}
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-foreground/80 text-sm">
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
              <h3 className="font-semibold text-lg text-foreground">What's included in a residential clean?</h3>
              <p className="text-foreground/70 text-sm">Our residential clean covers all essential areas: dusting, wiping surfaces, vacuuming/mopping, kitchen (countertops, sink, exterior appliances), and bathroom sanitization. Pricing varies by home size (BHK).</p>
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
