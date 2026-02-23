'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { contactFormSchema, ContactFormData } from '@/lib/validations';
import { formatPhone } from '@/lib/utils';
import { toast } from 'react-toastify';

export const generateMetadata = () => {
  return {
    title: 'Contact Us - BUSINESS',
    description: 'Get in touch with us for professional services tailored to local businesses.',
  };
};

export default function ContactPage() {
  const [formState, setFormState] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      await contactFormSchema.parse(formState);
      setIsSubmitting(true);
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });
      if (response.ok) {
        toast.success('Message sent successfully!');
        setFormState({
          name: '',
          email: '',
          phone: '',
          service: '',
          message: '',
        });
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      setSubmitError(error);
      toast.error('Error sending message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row">
      <div className="lg:w-1/2">
        <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="text"
            label="Name"
            value={formState.name}
            onChange={(event) => setFormState({ ...formState, name: event.target.value })}
            placeholder="John Doe"
          />
          <Input
            type="email"
            label="Email"
            value={formState.email}
            onChange={(event) => setFormState({ ...formState, email: event.target.value })}
            placeholder="john@example.com"
          />
          <Input
            type="tel"
            label="Phone"
            value={formState.phone}
            onChange={(event) => setFormState({ ...formState, phone: event.target.value })}
            placeholder="+1 (555) 000-0000"
          />
          <Input
            type="select"
            label="Service"
            value={formState.service}
            onChange={(event) => setFormState({ ...formState, service: event.target.value })}
            options={[
              { value: '', label: 'Select a service' },
              { value: 'service1', label: 'Service 1' },
              { value: 'service2', label: 'Service 2' },
            ]}
          />
          <Input
            type="textarea"
            label="Message"
            value={formState.message}
            onChange={(event) => setFormState({ ...formState, message: event.target.value })}
            placeholder="Your message here..."
          />
          <Button type="submit" disabled={isSubmitting} className={cn('btn', isSubmitting && 'loading')}>
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </Button>
          {submitError && <p className="text-red-500">{submitError.message}</p>}
        </form>
      </div>
      <div className="lg:w-1/2 lg:pl-8">
        <h2 className="text-3xl font-bold mb-4">Contact Info</h2>
        <ul className="space-y-2">
          <li>
            <span className="font-bold">Email:</span> <a href="mailto:hello@business.com">hello@business.com</a>
          </li>
          <li>
            <span className="font-bold">Phone:</span> <a href={`tel:${formatPhone('+1 (555) 000-0000')}`}>{formatPhone('+1 (555) 000-0000')}</a>
          </li>
          <li>
            <span className="font-bold">Address:</span> 123 Main Street, City, State 00000
          </li>
          <li>
            <span className="font-bold">Hours:</span> Mon-Fri 9am-6pm
          </li>
        </ul>
        <div className="h-64 w-full bg-gray-200 mt-8">Map placeholder</div>
      </div>
    </div>
  );
}