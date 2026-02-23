import { metadata } from '@/src/app/layout';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Hero from '@/components/layout/Hero';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';

export const metadata = {
  title: 'About | BUSINESS',
};

export default function AboutPage() {
  return (
    <>
      <Navbar className="bg-white" />
      <Hero headline="About Us" />
      <section className="py-20">
        <div className="container mx-auto p-4">
          <h2 className="text-3xl font-bold mb-4">Our Story</h2>
          <p className="text-lg mb-4">
            BUSINESS was founded with a mission to provide professional services to local businesses. Our vision is to be the trusted partner for businesses in our community.
          </p>
          <p className="text-lg mb-4">
            We are committed to delivering exceptional results and building long-term relationships with our clients.
          </p>
        </div>
      </section>
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto p-4">
          <h2 className="text-3xl font-bold mb-4">Our Values</h2>
          <div className="flex flex-wrap justify-center mb-4">
            <Card variant="outlined" className="w-full md:w-1/2 xl:w-1/4 p-6 text-center mb-4 md:mb-0">
              <i className="fas fa-lock text-4xl text-blue-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">Integrity</h3>
              <p className="text-lg">We operate with honesty and transparency in all our interactions.</p>
            </Card>
            <Card variant="outlined" className="w-full md:w-1/2 xl:w-1/4 p-6 text-center mb-4 md:mb-0">
              <i className="fas fa-trophy text-4xl text-blue-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">Excellence</h3>
              <p className="text-lg">We strive for excellence in everything we do.</p>
            </Card>
            <Card variant="outlined" className="w-full md:w-1/2 xl:w-1/4 p-6 text-center mb-4 md:mb-0">
              <i className="fas fa-lightbulb text-4xl text-blue-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">Innovation</h3>
              <p className="text-lg">We encourage creativity and innovation in our work.</p>
            </Card>
            <Card variant="outlined" className="w-full md:w-1/2 xl:w-1/4 p-6 text-center mb-4 md:mb-0">
              <i className="fas fa-users text-4xl text-blue-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">Community</h3>
              <p className="text-lg">We are committed to giving back to our community.</p>
            </Card>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="container mx-auto p-4">
          <h2 className="text-3xl font-bold mb-4">Our Stats</h2>
          <div className="flex flex-wrap justify-center mb-4">
            <Card variant="outlined" className="w-full md:w-1/2 xl:w-1/4 p-6 text-center mb-4 md:mb-0">
              <h3 className="text-4xl font-bold mb-2">100+</h3>
              <p className="text-lg">Clients</p>
            </Card>
            <Card variant="outlined" className="w-full md:w-1/2 xl:w-1/4 p-6 text-center mb-4 md:mb-0">
              <h3 className="text-4xl font-bold mb-2">5+</h3>
              <p className="text-lg">Years of Experience</p>
            </Card>
            <Card variant="outlined" className="w-full md:w-1/2 xl:w-1/4 p-6 text-center mb-4 md:mb-0">
              <h3 className="text-4xl font-bold mb-2">500+</h3>
              <p className="text-lg">Projects Completed</p>
            </Card>
            <Card variant="outlined" className="w-full md:w-1/2 xl:w-1/4 p-6 text-center mb-4 md:mb-0">
              <h3 className="text-4xl font-bold mb-2">98%</h3>
              <p className="text-lg">Client Satisfaction Rate</p>
            </Card>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="container mx-auto p-4">
          <h2 className="text-3xl font-bold mb-4">Our Team</h2>
          <div className="flex flex-wrap justify-center mb-4">
            <Card variant="outlined" className="w-full md:w-1/2 xl:w-1/3 p-6 text-center mb-4 md:mb-0">
              <h3 className="text-xl font-bold mb-2">John Doe</h3>
              <p className="text-lg">Founder & CEO</p>
              <p className="text-lg">John has over 10 years of experience in the industry.</p>
            </Card>
            <Card variant="outlined" className="w-full md:w-1/2 xl:w-1/3 p-6 text-center mb-4 md:mb-0">
              <h3 className="text-xl font-bold mb-2">Jane Smith</h3>
              <p className="text-lg">Marketing Manager</p>
              <p className="text-lg">Jane has a proven track record of delivering successful marketing campaigns.</p>
            </Card>
            <Card variant="outlined" className="w-full md:w-1/2 xl:w-1/3 p-6 text-center mb-4 md:mb-0">
              <h3 className="text-xl font-bold mb-2">Bob Johnson</h3>
              <p className="text-lg">Sales Director</p>
              <p className="text-lg">Bob has over 15 years of experience in sales and business development.</p>
            </Card>
          </div>
        </div>
      </section>
      <Footer className="bg-gray-100" />
    </>
  );
}