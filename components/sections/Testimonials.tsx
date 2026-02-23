import React from 'react';
import { cn } from '@/lib/utils';
import Card from '@/components/ui/Card';

const Testimonials = () => {
  return (
    <section
      className={cn(
        'bg-gray-100',
        'py-20',
        'md:py-24',
        'lg:py-28',
        'xl:py-32'
      )}
    >
      <div
        className={cn(
          'container',
          'mx-auto',
          'px-4',
          'md:px-6',
          'lg:px-8',
          'xl:px-10'
        )}
      >
        <h2
          className={cn(
            'text-3xl',
            'md:text-4xl',
            'lg:text-5xl',
            'xl:text-6xl',
            'font-bold',
            'text-center',
            'mb-8',
            'md:mb-10',
            'lg:mb-12',
            'xl:mb-14'
          )}
        >
          What Our Clients Say
        </h2>
        <div
          className={cn(
            'grid',
            'grid-cols-1',
            'md:grid-cols-2',
            'lg:grid-cols-3',
            'gap-4',
            'md:gap-6',
            'lg:gap-8',
            'xl:gap-10'
          )}
        >
          <Card
            variant="gray"
            className={cn('p-6', 'md:p-8', 'lg:p-10', 'xl:p-12')}
          >
            <div className={cn('flex', 'mb-4')}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="#6366f1"
                className={cn('w-5', 'h-5', 'mr-1')}
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.696h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.921-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.915a1 1 0 00.95-.696l1.519-4.674z" />
              </svg>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="#6366f1"
                className={cn('w-5', 'h-5', 'mr-1')}
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.696h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.921-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.915a1 1 0 00.95-.696l1.519-4.674z" />
              </svg>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="#6366f1"
                className={cn('w-5', 'h-5', 'mr-1')}
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.696h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.921-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.915a1 1 0 00.95-.696l1.519-4.674z" />
              </svg>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="#6366f1"
                className={cn('w-5', 'h-5', 'mr-1')}
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.696h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.921-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.915a1 1 0 00.95-.696l1.519-4.674z" />
              </svg>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="#6366f1"
                className={cn('w-5', 'h-5')}
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.696h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.921-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.915a1 1 0 00.95-.696l1.519-4.674z" />
              </svg>
            </div>
            <p className={cn('text-lg', 'md:text-xl', 'lg:text-2xl', 'xl:text-3xl')}>
              &quot;Professional services tailored to local businesses, just what we needed!&quot;
            </p>
            <div className={cn('mt-4', 'flex', 'items-center')}>
              <p
                className={cn(
                  'text-lg',
                  'md:text-xl',
                  'lg:text-2xl',
                  'xl:text-3xl',
                  'font-bold'
                )}
              >
                John Doe
              </p>
              <p
                className={cn(
                  'text-lg',
                  'md:text-xl',
                  'lg:text-2xl',
                  'xl:text-3xl',
                  'ml-2'
                )}
              >
                CEO at ABC Corporation
              </p>
            </div>
          </Card>
          <Card
            variant="gray"
            className={cn('p-6', 'md:p-8', 'lg:p-10', 'xl:p-12')}
          >
            <div className={cn('flex', 'mb-4')}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="#6366f1"
                className={cn('w-5', 'h-5', 'mr-1')}
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.696h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.921-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.915a1 1 0 00.95-.696l1.519-4.674z" />
              </svg>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="#6366f1"
                className={cn('w-5', 'h-5', 'mr-1')}
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.696h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.921-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.915a1 1 0 00.95-.696l1.519-4.674z" />
              </svg>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="#6366f1"
                className={cn('w-5', 'h-5', 'mr-1')}
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.696h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.921-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.915a1 1 0 00.95-.696l1.519-4.674z" />
              </svg>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="#6366f1"
                className={cn('w-5', 'h-5', 'mr-1')}
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.696h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.921-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.915a1 1 0 00.95-.696l1.519-4.674z" />
              </svg>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="#6366f1"
                className={cn('w-5', 'h-5')}
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.696h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.921-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.915a1 1 0 00.95-.696l1.519-4.674z" />
              </svg>
            </div>
            <p className={cn('text-lg', 'md:text-xl', 'lg:text-2xl', 'xl:text-3xl')}>
              &quot;Their team is very professional and always available to help.&quot;
            </p>
            <div className={cn('mt-4', 'flex', 'items-center')}>
              <p
                className={cn(
                  'text-lg',
                  'md:text-xl',
                  'lg:text-2xl',
                  'xl:text-3xl',
                  'font-bold'
                )}
              >
                Jane Smith
              </p>
              <p
                className={cn(
                  'text-lg',
                  'md:text-xl',
                  'lg:text-2xl',
                  'xl:text-3xl',
                  'ml-2'
                )}
              >
                Marketing Manager at DEF Inc.
              </p>
            </div>
          </Card>
          <Card
            variant="gray"
            className={cn('p-6', 'md:p-8', 'lg:p-10', 'xl:p-12')}
          >
            <div className={cn('flex', 'mb-4')}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="#6366f1"
                className={cn('w-5', 'h-5', 'mr-1')}

export default Testimonials;
