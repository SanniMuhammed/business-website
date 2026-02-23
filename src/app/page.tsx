import Hero from '@/components/layout/Hero';
import Services from '@/components/sections/Services';
import Testimonials from '@/components/sections/Testimonials';
import Button from '@/components/ui/Button';

export const metadata = {
  title: 'BUSINESS - Professional Services You Can Trust',
};

export default function Page() {
  return (
    <>
      <Hero />
      <Services />
      <Testimonials />
      <section className="bg-white py-20">
        <div className="container mx-auto p-4 pt-6 md:p-6 lg:p-12 xl:p-24">
          <h2 className="text-3xl font-bold text-gray-900">Get Started Today</h2>
          <p className="text-lg text-gray-600">
            Take the first step towards achieving your goals with our professional services.
          </p>
          <Button href="/contact" className="bg-[#6366f1] hover:bg-[#5f5fc7] text-white font-bold py-2 px-4 rounded">
            Get a Free Quote
          </Button>
        </div>
      </section>
    </>
  );
}