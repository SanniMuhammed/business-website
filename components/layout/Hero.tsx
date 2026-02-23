import Button from '@/components/ui/Button';

export default function Hero() {
  return (
    <section
      className="h-screen bg-gradient-to-b from-[#6366f1] to-[#4545ff] flex flex-col justify-center items-center p-4"
    >
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-5xl font-bold text-white mb-4">
          Built for Your Community
        </h1>
        <p className="text-lg text-gray-300 mb-8">
          Professional services tailored to local businesses.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <Button href="/contact" variant="primary">
            Get a Free Quote
          </Button>
          <Button href="/services" variant="outline">
            See Our Work
          </Button>
        </div>
      </div>
    </section>
  );
}