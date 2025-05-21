import Image from 'next/image';
import { Users, Target, ShieldCheck, Heart } from 'lucide-react';

export const metadata = {
  title: 'About Us - CleanSweep Home Services',
  description: 'Learn more about CleanSweep Home Services, our mission, values, and dedicated team for cleaning, maintenance, and home improvements.',
};

export default function AboutPage() {
  return (
    <div className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <section className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-4">About CleanSweep Home Services</h1>
          <p className="text-lg sm:text-xl text-foreground/80 max-w-3xl mx-auto">
            Your trusted partner in creating cleaner, healthier, happier, and more functional spaces. We are passionate about delivering exceptional results with a personal touch.
          </p>
        </section>

        <section className="mb-16">
          <Image 
            src="https://placehold.co/1200x500.png" 
            alt="CleanSweep team working together" 
            width={1200} 
            height={500}
            className="rounded-xl shadow-xl mx-auto"
            data-ai-hint="diverse team smiling"
          />
        </section>

        <section className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-semibold text-foreground mb-6">Our Story</h2>
            <p className="text-foreground/70 leading-relaxed mb-4">
              Founded with a simple mission: to provide reliable, high-quality home services that make a real difference in people's lives. CleanSweep Home Services started as a small, local operation driven by a commitment to excellence and customer satisfaction.
            </p>
            <p className="text-foreground/70 leading-relaxed">
              Over the years, we've grown into a trusted name in the home services industry, thanks to our dedicated team, meticulous attention to detail, and unwavering focus on our clients' needs. We believe a well-maintained and clean environment is essential for well-being, and we're proud to contribute to healthier homes and more productive workplaces.
            </p>
          </div>
          <div>
            <Image 
              src="https://placehold.co/600x400.png" 
              alt="Founder of CleanSweep" 
              width={600} 
              height={400}
              className="rounded-lg shadow-lg"
              data-ai-hint="friendly person"
            />
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-center text-foreground mb-10">Our Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <Target className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Excellence</h3>
              <p className="text-foreground/70 text-sm">We strive for perfection in every task, ensuring the highest standards of quality and service.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <ShieldCheck className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Integrity</h3>
              <p className="text-foreground/70 text-sm">We operate with honesty, transparency, and respect for our clients and their spaces.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <Users className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Customer Focus</h3>
              <p className="text-foreground/70 text-sm">Your satisfaction is our top priority. We listen and adapt to your unique needs.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <Heart className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Care</h3>
              <p className="text-foreground/70 text-sm">We treat your home or office as if it were our own, with utmost care and attention.</p>
            </div>
          </div>
        </section>
        
        <section className="text-center">
          <h2 className="text-3xl font-semibold text-foreground mb-6">Meet Our Team (Placeholder)</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto mb-8">
            Our team of professionals is experienced, background-checked, and passionate about their work. We're dedicated to making your space perfect!
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {[1,2,3,4].map(i => (
                 <div key={i} className="flex flex-col items-center">
                    <Image src={`https://placehold.co/200x200.png`} alt={`Team member ${i}`} width={150} height={150} className="rounded-full mb-2 shadow-md" data-ai-hint="professional portrait"/>
                    <h4 className="font-semibold text-foreground">Team Member {i}</h4>
                    <p className="text-sm text-primary">Service Specialist</p>
                 </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
