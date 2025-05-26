
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { HomeIcon, BriefcaseIcon, LayersIcon, SparklesIcon, CheckSquare, Move, PaintRoller, Wrench, Grid } from 'lucide-react';

export const metadata = {
  title: 'Our Services - CleanSweep Home Services',
  description: 'Explore the range of professional cleaning, maintenance, and home improvement services offered by CleanSweep Home Services.',
};

const serviceDetails = [
  {
    id: 'residential',
    title: 'Residential Cleaning',
    icon: <HomeIcon className="h-12 w-12 text-primary" />,
    shortDescription: 'Comprehensive cleaning for homes of all sizes. We create a healthy and comfortable living environment for you and your family.',
    longDescription: 'Our residential cleaning services cover everything from dusting and vacuuming to kitchen and bathroom sanitization. We offer regular cleaning schedules (weekly, bi-weekly, monthly) as well as one-time deep cleans. Our team uses eco-friendly products to ensure your home is not only clean but also safe. Pricing varies based on the size of your home (e.g., 1BHK, 2BHK, Villa). Please see our pricing page or contact us for a detailed quote.',
    features: ['Kitchen Cleaning (surfaces, sink, microwave)', 'Bathroom Sanitization (toilet, shower, sink)', 'Dusting all surfaces', 'Vacuuming and Mopping floors', 'Bedroom Tidying', 'Customizable plans available'],
    image: '/images/residential.jpg',
    imageHint: 'Indian livingroom',
  },
  {
    id: 'commercial',
    title: 'Commercial Cleaning',
    icon: <BriefcaseIcon className="h-12 w-12 text-primary" />,
    shortDescription: 'Reliable and efficient cleaning for offices, retail spaces, and other business establishments. Maintain a professional and hygienic workspace.',
    longDescription: 'CleanSweep Home Services provides tailored commercial cleaning solutions to fit your business needs and schedule. We understand the importance of a clean and presentable workspace for both your employees and clients. Our services include office cleaning, retail store cleaning, medical facility cleaning, and more, all performed with minimal disruption to your operations.',
    features: ['Office Cubicle & Desk Cleaning', 'Restroom Sanitization & Restocking', 'Trash Removal & Recycling', 'Floor Care (carpet, hard floors)', 'Common Area & Lobby Cleaning'],
    image: '/images/commercial.jpeg',
    imageHint: 'Indian office',
  },
  {
    id: 'deep-cleaning',
    title: 'Deep Cleaning Services',
    icon: <LayersIcon className="h-12 w-12 text-primary" />,
    shortDescription: 'Thorough top-to-bottom cleaning for a truly pristine environment. Ideal for move-ins, move-outs, or seasonal cleaning.',
    longDescription: 'Our deep cleaning service is an intensive clean designed to get your space to a high standard of cleanliness. It includes all aspects of a standard clean plus detailed attention to areas often overlooked. This is perfect for preparing a home for sale, after renovations, or just for a comprehensive refresh.',
    features: ['Inside Ovens & Refrigerators', 'Baseboard & Trim Cleaning', 'Window Sills & Blinds', 'Light Fixtures & Ceiling Fans', 'Detailed Grout Cleaning'],
    image: '/images/deep.jpg',
    imageHint: 'Indian cleaning',
  },
  {
    id: 'specialty-cleaning',
    title: 'Specialty Cleaning',
    icon: <SparklesIcon className="h-12 w-12 text-primary" />,
    shortDescription: 'Custom cleaning solutions for specific needs, such as post-construction cleanup, event cleaning, or upholstery care.',
    longDescription: 'Do you have unique cleaning requirements? CleanSweep Home Services offers specialty cleaning services to tackle challenging tasks. From post-construction debris removal to pre/post-event cleanup and detailed upholstery and carpet care, our skilled team is equipped to handle it all with precision and care.',
    features: ['Post-Construction Cleaning', 'Event Pre & Post Cleaning', 'Upholstery & Carpet Cleaning', 'Window Washing (Interior/Exterior)', 'Customized Cleaning Plans'],
    image: '/images/speciality.jpg',
    imageHint: 'Indian equipment',
  },
  {
    id: 'room-shifting',
    title: 'Room Shifting',
    icon: <Move className="h-12 w-12 text-primary" />,
    shortDescription: 'Efficient and careful room shifting services to help you rearrange your space with ease.',
    longDescription: 'Whether you\'re reorganizing your home, preparing for a new furniture delivery, or just need help moving heavy items, our room shifting service provides the muscle and care you need. We handle your belongings with utmost respect, ensuring a smooth and stress-free rearrangement. Pricing depends on the scope of work, number of items, and home size (e.g., 1BHK, 2BHK). Check our pricing page or request a quote.',
    features: ['Furniture rearrangement within home/apartment', 'Heavy item lifting and placement', 'Assistance with decluttering during shifting', 'Careful handling of fragile items', 'Service for all home sizes (BHK-based pricing)'],
    image: '/images/shifting.jpg',
    imageHint: 'Indian moving',
  },
  {
    id: 'painting',
    title: 'Painting Services',
    icon: <PaintRoller className="h-12 w-12 text-primary" />,
    shortDescription: 'Professional painting services to refresh your home or office, inside and out.',
    longDescription: 'Give your space a new lease on life with our expert painting services. We handle everything from prep work (sanding, priming) to the final coat, using high-quality paints for a durable and beautiful finish. Whether it\'s a single room or a full exterior, we deliver meticulous results tailored to your preferences.',
    features: ['Interior wall and ceiling painting', 'Exterior surface painting', 'Trim and door painting', 'Surface preparation (sanding, priming)', 'Color consultation available'],
    image: '/images/paint.jpg',
    imageHint: 'Indian painting',
  },
  {
    id: 'plumbing',
    title: 'Plumbing Services',
    icon: <Wrench className="h-12 w-12 text-primary" />,
    shortDescription: 'Reliable plumbing solutions for leaks, installations, and repairs.',
    longDescription: 'From leaky faucets to new fixture installations, our experienced plumbers provide prompt and reliable service. We tackle a wide range of plumbing issues to ensure your systems are running smoothly and efficiently, preventing costly water damage and ensuring your comfort.',
    features: ['Leak detection and repair', 'Faucet and fixture installation/repair', 'Toilet repair and installation', 'Drain cleaning and unblocking', 'Pipe repair and replacement'],
    image: '/images/plumber.jpg',
    imageHint: 'Indian plumber',
  },
  {
    id: 'tiles-fitting',
    title: 'Tiles Fitting & Repair',
    icon: <Grid className="h-12 w-12 text-primary" />,
    shortDescription: 'Expert tile installation and repair for floors, walls, and backsplashes.',
    longDescription: 'Enhance the beauty and durability of your spaces with our professional tile fitting services. We work with ceramic, porcelain, stone, and other tile types for flawless installations in kitchens, bathrooms, and more. We also handle tile repairs, replacements, and grouting.',
    features: ['Floor and wall tiling', 'Backsplash installation', 'Grout work and sealing', 'Tile repair and replacement', 'Variety of tile materials supported'],
    image: '/images/tiles.jpg',
    imageHint: 'Indian tiling',
  }
];

export default function ServicesPage() {
  return (
    <div className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <section className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-4">Our Home Services</h1>
          <p className="text-lg sm:text-xl text-foreground/80 max-w-3xl mx-auto">
            Discover our comprehensive range of professional cleaning, maintenance, and home improvement solutions designed to meet your every need.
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
                  <Link href={`/book-now?service=${service.id}`}>{service.title === "Commercial Cleaning" ? "Get Commercial Quote" : `Book ${service.title}`}</Link>
                </Button>
              </div>
            </section>
          ))}
        </div>

        <section className="text-center mt-20 py-12 bg-primary/10 rounded-xl">
          <h2 className="text-3xl font-semibold text-foreground mb-6">Ready for a Better Space?</h2>
          <p className="text-lg text-foreground/70 max-w-xl mx-auto mb-8">
            Let CleanSweep Home Services take care of the hard work so you can focus on what matters most.
          </p>
          <Button size="xl" asChild className="rounded-full text-lg px-10 py-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <Link href="/book-now">Get Your Free Quote Today</Link>
          </Button>
        </section>
      </div>
    </div>
  );
}
