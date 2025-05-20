import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { HomeIcon, BriefcaseIcon, LayersIcon, SprayCan, SparklesIcon, CheckSquare } from 'lucide-react';

export const metadata = {
  title: 'Our Services - CleanSweep Services',
  description: 'Explore the range of professional cleaning services offered by CleanSweep, from residential to commercial and specialized cleaning.',
};

const serviceDetails = [
  {
    id: 'residential',
    title: 'Residential Cleaning',
    icon: <HomeIcon className="h-12 w-12 text-primary" />,
    shortDescription: 'Comprehensive cleaning for homes of all sizes. We create a healthy and comfortable living environment for you and your family.',
    longDescription: 'Our residential cleaning services cover everything from dusting and vacuuming to kitchen and bathroom sanitization. We offer regular cleaning schedules (weekly, bi-weekly, monthly) as well as one-time deep cleans. Our team uses eco-friendly products to ensure your home is not only clean but also safe.',
    features: ['Kitchen Cleaning (surfaces, sink, microwave)', 'Bathroom Sanitization (toilet, shower, sink)', 'Dusting all surfaces', 'Vacuuming and Mopping floors', 'Bedroom Tidying'],
    image: 'https://placehold.co/800x500.png',
    imageHint: 'bright living room',
  },
  {
    id: 'commercial',
    title: 'Commercial Cleaning',
    icon: <BriefcaseIcon className="h-12 w-12 text-primary" />,
    shortDescription: 'Reliable and efficient cleaning for offices, retail spaces, and other business establishments. Maintain a professional and hygienic workspace.',
    longDescription: 'CleanSweep provides tailored commercial cleaning solutions to fit your business needs and schedule. We understand the importance of a clean and presentable workspace for both your employees and clients. Our services include office cleaning, retail store cleaning, medical facility cleaning, and more, all performed with minimal disruption to your operations.',
    features: ['Office Cubicle & Desk Cleaning', 'Restroom Sanitization & Restocking', 'Trash Removal & Recycling', 'Floor Care (carpet, hard floors)', 'Common Area & Lobby Cleaning'],
    image: 'https://placehold.co/800x500.png',
    imageHint: 'modern office lobby',
  },
  {
    id: 'deep-cleaning',
    title: 'Deep Cleaning Services',
    icon: <LayersIcon className="h-12 w-12 text-primary" />,
    shortDescription: 'Thorough top-to-bottom cleaning for a truly pristine environment. Ideal for move-ins, move-outs, or seasonal cleaning.',
    longDescription: 'Our deep cleaning service is an intensive clean designed to get your space to a high standard of cleanliness. It includes all aspects of a standard clean plus detailed attention to areas often overlooked. This is perfect for preparing a home for sale, after renovations, or just for a comprehensive refresh.',
    features: ['Inside Ovens & Refrigerators', 'Baseboard & Trim Cleaning', 'Window Sills & Blinds', 'Light Fixtures & Ceiling Fans', 'Detailed Grout Cleaning'],
    image: 'https://placehold.co/800x500.png',
    imageHint: 'detailed cleaning',
  },
  {
    id: 'specialty',
    title: 'Specialty Cleaning',
    icon: <SparklesIcon className="h-12 w-12 text-primary" />,
    shortDescription: 'Custom cleaning solutions for specific needs, such as post-construction cleanup, event cleaning, or upholstery care.',
    longDescription: 'Do you have unique cleaning requirements? CleanSweep offers specialty cleaning services to tackle challenging tasks. From post-construction debris removal to pre/post-event cleanup and detailed upholstery and carpet care, our skilled team is equipped to handle it all with precision and care.',
    features: ['Post-Construction Cleaning', 'Event Pre & Post Cleaning', 'Upholstery & Carpet Cleaning', 'Window Washing (Interior/Exterior)', 'Customized Cleaning Plans'],
    image: 'https://placehold.co/800x500.png',
    imageHint: 'special equipment',
  }
];

export default function ServicesPage() {
  return (
    <div className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <section className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-4">Our Cleaning Services</h1>
          <p className="text-lg sm:text-xl text-foreground/80 max-w-3xl mx-auto">
            Discover our comprehensive range of professional cleaning solutions designed to meet your every need, ensuring a spotless and healthy environment.
          </p>
        </section>

        <div className="space-y-16">
          {serviceDetails.map((service, index) => (
            <section key={service.id} id={service.id} className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 md:gap-12 bg-card p-8 md:p-12 rounded-xl shadow-xl`}>
              <div className="lg:w-1/2">
                <Image 
                  src={service.image}
                  alt={service.title} 
                  width={800} 
                  height={500}
                  className="rounded-lg shadow-lg object-cover w-full h-auto max-h-[500px]"
                  data-ai-hint={service.imageHint}
                />
              </div>
              <div className="lg:w-1/2">
                <div className="mb-4">{service.icon}</div>
                <h2 className="text-3xl font-semibold text-foreground mb-4">{service.title}</h2>
                <p className="text-foreground/70 leading-relaxed mb-6">{service.longDescription}</p>
                <h3 className="text-xl font-medium text-foreground mb-3">Key Features:</h3>
                <ul className="space-y-2 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-foreground/80">
                      <CheckSquare className="h-5 w-5 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button size="lg" asChild className="rounded-full shadow-md hover:shadow-lg transition-shadow">
                  <Link href={`/book-now?service=${service.id}`}>Book {service.title}</Link>
                </Button>
              </div>
            </section>
          ))}
        </div>

        <section className="text-center mt-20 py-12 bg-primary/10 rounded-xl">
          <h2 className="text-3xl font-semibold text-foreground mb-6">Ready for a Cleaner Space?</h2>
          <p className="text-lg text-foreground/70 max-w-xl mx-auto mb-8">
            Let CleanSweep take care of the cleaning so you can focus on what matters most.
          </p>
          <Button size="xl" asChild className="rounded-full text-lg px-10 py-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <Link href="/book-now">Get Your Free Quote Today</Link>
          </Button>
        </section>
      </div>
    </div>
  );
}
