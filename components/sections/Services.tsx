import { Card } from '@/components/ui/Card';

const services = [
  { icon: '📈', title: 'Web Design', description: 'Custom website design tailored to your business needs' },
  { icon: '📊', title: 'Digital Marketing', description: 'Expert online marketing strategies to reach your target audience' },
  { icon: '🔍', title: 'SEO Optimization', description: 'Improve your website\'s search engine ranking and visibility' },
  { icon: '🎨', title: 'Brand Identity', description: 'Develop a strong brand identity that reflects your business values' },
  { icon: '📱', title: 'Social Media', description: 'Effective social media management to engage with your audience' },
  { icon: '📄', title: 'Content Creation', description: 'High-quality content creation to showcase your brand\'s story' },
];

const Services = () => {
  return (
    <section className="py-20">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Services</h2>
      <p className="text-lg text-gray-600 mb-8">We offer a range of professional services to help your business thrive</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <Card key={index} variant="outlined" className="bg-white shadow-md">
            <div className={`flex justify-center mb-4 p-4 bg-${'#6366f1'}-500 rounded-full text-white`}>
              <span className="text-2xl">{service.icon}</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
            <p className="text-gray-600">{service.description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Services;