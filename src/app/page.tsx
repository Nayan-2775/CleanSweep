import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import DynamicContentAdapter from '@/components/dynamic-content-adapter';
import { CheckCircle, Star, Users, Zap } from 'lucide-react';

// Placeholder icons, moved to top to ensure initialization before use
const HomeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
);
const BriefcaseIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
);
const LayersIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
);
const LeafIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M11 20A7 7 0 0 1 4 13H2a10 10 0 0 0 10 10zM2 13a10 10 0 0 0 5 8.66M21 3l-9.4 9.4A5 5 0 0 0 5 17.66"></path><path d="M21 3a7 7 0 0 0-13-1"></path></svg>
);

const services = [
  {
    title: 'Residential Cleaning',
    description: 'Comprehensive cleaning for homes of all sizes. We leave your space spotless and fresh.',
    icon: <HomeIcon className="h-10 w-10 text-primary mb-4" />,
    image: 'https://placehold.co/600x400.png',
    imageHint: 'clean house'
  },
  {
    title: 'Commercial Cleaning',
    description: 'Reliable and efficient cleaning services for offices, retail spaces, and other businesses.',
    icon: <BriefcaseIcon className="h-10 w-10 text-primary mb-4" />,
    image: 'https://placehold.co/600x400.png',
    imageHint: 'modern office'
  },
  {
    title: 'Deep Cleaning',
    description: 'Thorough top-to-bottom cleaning for a truly pristine environment. Perfect for move-ins or special occasions.',
    icon: <LayersIcon className="h-10 w-10 text-primary mb-4" />,
    image: 'https://placehold.co/600x400.png',
    imageHint: 'sparkling kitchen'
  },
];

const whyChooseUsItems = [
  { text: 'Experienced & Vetted Professionals', icon: <Users className="h-6 w-6 text-primary" /> },
  { text: 'Eco-Friendly Cleaning Options', icon: <LeafIcon className="h-6 w-6 text-primary" /> },
  { text: 'Satisfaction Guaranteed', icon: <CheckCircle className="h-6 w-6 text-primary" /> },
  { text: 'Flexible Scheduling & Easy Booking', icon: <Zap className="h-6 w-6 text-primary" /> },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="absolute inset-0 opacity-50 overflow-hidden">
           {/* Decorative background elements can be added here */}
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Experience a <span className="text-primary">Spotless</span> Home, Effortlessly
          </h1>
          <p className="text-lg sm:text-xl text-foreground/80 max-w-2xl mx-auto mb-10">
            CleanSweep offers premium cleaning services tailored to your needs. Enjoy a pristine living space without lifting a finger.
          </p>
          <Button size="lg" asChild className="rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 px-10 py-6 text-lg">
            <Link href="/book-now">Book Your Cleaning Today</Link>
          </Button>
          <div className="mt-12">
            <Image 
              src="https://placehold.co/1200x600.png" 
              alt="Happy family in a clean home" 
              width={1200} 
              height={600}
              className="rounded-xl shadow-2xl mx-auto"
              data-ai-hint="clean living room"
              priority
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-foreground mb-4">Our Cleaning Services</h2>
          <p className="text-lg text-foreground/70 text-center max-w-xl mx-auto mb-12">
            We offer a wide range of cleaning services to meet your every need.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <Card key={service.title} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-xl">
                <CardHeader className="p-0">
                  <Image 
                    src={service.image} 
                    alt={service.title} 
                    width={600} 
                    height={400} 
                    className="w-full h-48 object-cover"
                    data-ai-hint={service.imageHint}
                  />
                </CardHeader>
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-2">{service.icon}</div>
                  <CardTitle className="text-xl font-semibold text-foreground mb-2">{service.title}</CardTitle>
                  <CardDescription className="text-foreground/70 text-sm">{service.description}</CardDescription>
                  <Button variant="link" asChild className="mt-4 text-primary">
                    <Link href="/services">Learn More</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-secondary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <Image 
                src="https://placehold.co/600x500.png" 
                alt="Cleaning professionals at work" 
                width={600} 
                height={500}
                className="rounded-xl shadow-xl"
                data-ai-hint="cleaning team"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Why Choose CleanSweep?</h2>
              <p className="text-lg text-foreground/70 mb-8">
                We are committed to providing an exceptional cleaning experience with every visit. Here’s what sets us apart:
              </p>
              <ul className="space-y-4">
                {whyChooseUsItems.map((item) => (
                  <li key={item.text} className="flex items-start gap-3">
                    <span className="flex-shrink-0 mt-1">{item.icon}</span>
                    <span className="text-foreground/90">{item.text}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" asChild className="mt-10 rounded-full shadow-md hover:shadow-lg transition-shadow">
                <Link href="/about">More About Our Values</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-foreground mb-12">What Our Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-xl p-6 bg-card">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, starIdx) => (
                    <Star key={starIdx} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-foreground/80 mb-4 italic">"CleanSweep did an amazing job! My house has never been cleaner. Highly recommend their services."</p>
                <p className="font-semibold text-foreground">- Client Name {i}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Dynamic Content Adaptation Section */}
      <section id="ai-adapter" className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-foreground mb-4">Personalized Offers Just For You</h2>
          <p className="text-lg text-foreground/70 text-center max-w-xl mx-auto mb-12">
            Our AI can tailor content based on your location or preferences. Give it a try!
          </p>
          <DynamicContentAdapter />
        </div>
      </section>
    </div>
  );
}
