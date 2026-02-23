import Link from 'next/link';
import { cn } from '@/lib/utils';

interface FooterProps {
  className?: string;
}

export default function Footer({ className }: FooterProps) {
  return (
    <footer
      className={cn(
        'bg-gray-900 text-white',
        'py-12',
        'md:py-16',
        'lg:py-20',
        className
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-between lg:-mx-4">
          <div className="w-full lg:w-1/2 xl:w-1/3 px-4 lg:px-6 mb-8 lg:mb-0">
            <div className="flex items-center mb-4">
              <span className="text-2xl font-bold text-gray-100">B.</span>
              <p className="ml-2 text-lg">Professional Services You Can Trust</p>
            </div>
            <ul className="flex flex-wrap mb-4">
              <li className="mr-4 mb-4">
                <Link href="/">
                  <a>Home</a>
                </Link>
              </li>
              <li className="mr-4 mb-4">
                <Link href="/about">
                  <a>About</a>
                </Link>
              </li>
              <li className="mr-4 mb-4">
                <Link href="/services">
                  <a>Services</a>
                </Link>
              </li>
              <li className="mr-4 mb-4">
                <Link href="/contact">
                  <a>Contact</a>
                </Link>
              </li>
            </ul>
          </div>
          <div className="w-full lg:w-1/2 xl:w-1/3 px-4 lg:px-6 mb-8 lg:mb-0">
            <h3 className="mb-4 text-lg font-bold">Contact Info</h3>
            <ul>
              <li className="mb-2">
                <a href="mailto:hello@business.com" className="text-gray-200 hover:text-gray-100">
                  hello@business.com
                </a>
              </li>
              <li className="mb-2">
                <a href="tel:+1 (555) 000-0000" className="text-gray-200 hover:text-gray-100">
                  +1 (555) 000-0000
                </a>
              </li>
              <li className="mb-2">
                <p className="text-gray-200">123 Main Street, City, State 00000</p>
              </li>
              <li className="mb-2">
                <p className="text-gray-200">Mon-Fri 9am-6pm</p>
              </li>
            </ul>
          </div>
          <div className="w-full lg:w-1/2 xl:w-1/3 px-4 lg:px-6 mb-8 lg:mb-0">
            <h3 className="mb-4 text-lg font-bold">Social Links</h3>
            <ul className="flex flex-wrap mb-4">
              <li className="mr-4 mb-4">
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-200 hover:text-gray-100"
                >
                  <i className="fa fa-twitter" aria-hidden="true"></i>
                </a>
              </li>
              <li className="mr-4 mb-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-200 hover:text-gray-100"
                >
                  <i className="fa fa-instagram" aria-hidden="true"></i>
                </a>
              </li>
              <li className="mr-4 mb-4">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-200 hover:text-gray-100"
                >
                  <i className="fa fa-facebook" aria-hidden="true"></i>
                </a>
              </li>
              <li className="mr-4 mb-4">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-200 hover:text-gray-100"
                >
                  <i className="fa fa-linkedin" aria-hidden="true"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="text-center text-gray-200 mt-8">
          &copy; 2025 BUSINESS
        </div>
      </div>
    </footer>
  );
}