import { metadata } from '@/src/app/layout';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Hero from '@/components/layout/Hero';

export const metadata = {
  title: 'Services | BUSINESS',
};

export default function ServicesPage() {
  return (
    <div>
      <Hero headline="Our Services" />
      <section className="container mx-auto p-4 pt-6 md:p-6 lg:p-12 xl:p-24">
        <h2 className="text-3xl font-bold mb-4">Our Services</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card variant="outlined" className="p-4">
            <h3 className="text-xl font-bold mb-2">
              <i className="fa-solid fa-pen-to-square text-blue-500 mr-2" />
              Content Creation
            </h3>
            <p className="mb-4">
              Our team of expert content creators will help you develop a content
              strategy that drives engagement and conversion.
            </p>
            <ul className="list-disc pl-4 mb-4">
              <li>Blog posts</li>
              <li>Social media posts</li>
              <li>Email newsletters</li>
            </ul>
          </Card>
          <Card variant="outlined" className="p-4">
            <h3 className="text-xl font-bold mb-2">
              <i className="fa-solid fa-chart-line text-blue-500 mr-2" />
              Digital Marketing
            </h3>
            <p className="mb-4">
              Our digital marketing services include SEO, PPC, social media
              advertising, and more.
            </p>
            <ul className="list-disc pl-4 mb-4">
              <li>SEO audit and optimization</li>
              <li>PPC campaign management</li>
              <li>Social media advertising</li>
            </ul>
          </Card>
          <Card variant="outlined" className="p-4">
            <h3 className="text-xl font-bold mb-2">
              <i className="fa-solid fa-code text-blue-500 mr-2" />
              Web Development
            </h3>
            <p className="mb-4">
              Our team of expert web developers will help you build a website that
              drives results.
            </p>
            <ul className="list-disc pl-4 mb-4">
              <li>Custom website design</li>
              <li>Website development</li>
              <li>E-commerce solutions</li>
            </ul>
          </Card>
          <Card variant="outlined" className="p-4">
            <h3 className="text-xl font-bold mb-2">
              <i className="fa-solid fa-camera text-blue-500 mr-2" />
              Photography
            </h3>
            <p className="mb-4">
              Our team of expert photographers will help you capture the perfect
              shot.
            </p>
            <ul className="list-disc pl-4 mb-4">
              <li>Product photography</li>
              <li>Portrait photography</li>
              <li>Event photography</li>
            </ul>
          </Card>
          <Card variant="outlined" className="p-4">
            <h3 className="text-xl font-bold mb-2">
              <i className="fa-solid fa-video text-blue-500 mr-2" />
              Videography
            </h3>
            <p className="mb-4">
              Our team of expert videographers will help you create stunning video
              content.
            </p>
            <ul className="list-disc pl-4 mb-4">
              <li>Corporate videos</li>
              <li>Event videos</li>
              <li>Social media videos</li>
            </ul>
          </Card>
          <Card variant="outlined" className="p-4">
            <h3 className="text-xl font-bold mb-2">
              <i className="fa-solid fa-palette text-blue-500 mr-2" />
              Graphic Design
            </h3>
            <p className="mb-4">
              Our team of expert graphic designers will help you create stunning
              visual content.
            </p>
            <ul className="list-disc pl-4 mb-4">
              <li>Logo design</li>
              <li>Brochure design</li>
              <li>Infographic design</li>
            </ul>
          </Card>
        </div>
      </section>
      <section className="container mx-auto p-4 pt-6 md:p-6 lg:p-12 xl:p-24">
        <h2 className="text-3xl font-bold mb-4">Our Process</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card variant="outlined" className="p-4">
            <h3 className="text-xl font-bold mb-2">
              <i className="fa-solid fa-magnifying-glass text-blue-500 mr-2" />
              Discover
            </h3>
            <p className="mb-4">
              We start by understanding your business goals and objectives.
            </p>
          </Card>
          <Card variant="outlined" className="p-4">
            <h3 className="text-xl font-bold mb-2">
              <i className="fa-solid fa-pen-to-square text-blue-500 mr-2" />
              Plan
            </h3>
            <p className="mb-4">
              We develop a customized plan to help you achieve your business
              goals.
            </p>
          </Card>
          <Card variant="outlined" className="p-4">
            <h3 className="text-xl font-bold mb-2">
              <i className="fa-solid fa-rocket text-blue-500 mr-2" />
              Execute
            </h3>
            <p className="mb-4">
              We execute the plan and deliver high-quality results.
            </p>
          </Card>
          <Card variant="outlined" className="p-4">
            <h3 className="text-xl font-bold mb-2">
              <i className="fa-solid fa-check text-blue-500 mr-2" />
              Deliver
            </h3>
            <p className="mb-4">
              We deliver the final product and ensure that you are satisfied with
              the results.
            </p>
          </Card>
        </div>
      </section>
      <section className="container mx-auto p-4 pt-6 md:p-6 lg:p-12 xl:p-24">
        <h2 className="text-3xl font-bold mb-4">Pricing</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card variant="outlined" className="p-4">
            <h3 className="text-xl font-bold mb-2">Starter</h3>
            <p className="text-3xl font-bold mb-4">$99/month</p>
            <ul className="list-disc pl-4 mb-4">
              <li>Basic features</li>
              <li>Limited support</li>
            </ul>
          </Card>
          <Card variant="outlined" className="p-4">
            <h3 className="text-xl font-bold mb-2">Professional</h3>
            <p className="text-3xl font-bold mb-4">$299/month</p>
            <ul className="list-disc pl-4 mb-4">
              <li>Advanced features</li>
              <li>Priority support</li>
            </ul>
          </Card>
          <Card variant="outlined" className="p-4">
            <h3 className="text-xl font-bold mb-2">Enterprise</h3>
            <p className="text-3xl font-bold mb-4">Custom pricing</p>
            <ul className="list-disc pl-4 mb-4">
              <li>Custom features</li>
              <li>Dedicated support</li>
            </ul>
          </Card>
        </div>
      </section>
      <section className="container mx-auto p-4 pt-6 md:p-6 lg:p-12 xl:p-24">
        <h2 className="text-3xl font-bold mb-4">Get Started</h2>
        <Button href="/contact" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Get a Free Quote
        </Button>
      </section>
    </div>
  );
}