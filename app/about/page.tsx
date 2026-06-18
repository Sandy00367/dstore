'use client';

import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { 
  Award, 
  Users, 
  TrendingUp, 
  Heart, 
  Shield, 
  Zap,
  Target,
  Globe,
  Truck,
  HeadphonesIcon
} from 'lucide-react';

export default function AboutPage() {
  const stats = [
    { label: 'Happy Customers', value: '50K+', icon: Users },
    { label: 'Products Sold', value: '200K+', icon: TrendingUp },
    { label: 'Years in Business', value: '5+', icon: Award },
    { label: 'Countries Served', value: '25+', icon: Globe },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Customer First',
      description: 'Your satisfaction is our top priority. We go above and beyond to ensure you have the best shopping experience.',
    },
    {
      icon: Shield,
      title: 'Quality Guaranteed',
      description: 'Every product is carefully selected and tested to meet our high standards of quality and durability.',
    },
    {
      icon: Zap,
      title: 'Fast & Reliable',
      description: 'Quick shipping, hassle-free returns, and responsive customer support whenever you need us.',
    },
    {
      icon: Target,
      title: 'Innovation Driven',
      description: 'We continuously improve our platform and offerings to provide you with the latest and greatest.',
    },
  ];

  const team = [
    { name: 'Sarah Johnson', role: 'Founder & CEO', image: 'SJ' },
    { name: 'Michael Chen', role: 'Chief Technology Officer', image: 'MC' },
    { name: 'Emily Davis', role: 'Head of Operations', image: 'ED' },
    { name: 'David Wilson', role: 'Customer Success Lead', image: 'DW' },
  ];

  const milestones = [
    { year: '2019', title: 'Company Founded', description: 'Started with a vision to revolutionize online shopping' },
    { year: '2020', title: 'Expanded Product Line', description: 'Added electronics, fashion, and home categories' },
    { year: '2022', title: 'International Launch', description: 'Began serving customers in 25+ countries' },
    { year: '2024', title: '50K Customers', description: 'Reached major milestone of 50,000 happy customers' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 dark:text-white mb-6">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-purple-600">SDStore</span>
          </h1>
          <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto mb-8">
            We're on a mission to make online shopping easy, enjoyable, and accessible to everyone. 
            Quality products, exceptional service, and customer satisfaction are at the heart of everything we do.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/products">
              <Button size="lg">
                Shop Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="border-2 border-neutral-200 dark:border-neutral-700 hover:border-primary-500 transition-colors">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">
                    {stat.value}
                  </p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {stat.label}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Our Story */}
        <Card className="mb-16 border-2 border-neutral-200 dark:border-neutral-700">
          <CardContent className="p-10">
            <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-6 text-center">
              Our Story
            </h2>
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-lg text-neutral-700 dark:text-neutral-300 mb-4">
                Founded in 2019, SDStore began with a simple idea: make online shopping better for everyone. 
                What started as a small operation has grown into a trusted platform serving customers worldwide.
              </p>
              <p className="text-lg text-neutral-700 dark:text-neutral-300 mb-4">
                We believe that shopping should be more than just a transaction. It should be an experience – 
                one that's convenient, enjoyable, and built on trust. That's why we carefully curate our products, 
                work with reliable suppliers, and provide exceptional customer service every step of the way.
              </p>
              <p className="text-lg text-neutral-700 dark:text-neutral-300">
                Today, we're proud to serve over 50,000 customers across 25+ countries, delivering quality products 
                and outstanding service that keeps them coming back. But we're not stopping here – we're continuously 
                innovating and expanding to serve you better.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Our Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-10 text-center">
            Our Values
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="border-2 border-neutral-200 dark:border-neutral-700 hover:border-primary-500 transition-colors">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-primary-100 to-purple-100 dark:from-primary-900/30 dark:to-purple-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon className="w-7 h-7 text-primary-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                          {value.title}
                        </h3>
                        <p className="text-neutral-600 dark:text-neutral-400">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-10 text-center">
            Our Journey
          </h2>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-500 to-purple-600 hidden md:block" />
            
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="relative">
                  <div className="flex items-start gap-8">
                    {/* Year badge */}
                    <div className="hidden md:flex w-16 h-16 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full items-center justify-center flex-shrink-0 relative z-10">
                      <span className="text-white font-bold text-sm">{milestone.year}</span>
                    </div>
                    
                    {/* Content */}
                    <Card className="flex-1 border-2 border-neutral-200 dark:border-neutral-700">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-2 md:hidden">
                          <span className="px-3 py-1 bg-gradient-to-r from-primary-500 to-purple-600 text-white rounded-full text-sm font-bold">
                            {milestone.year}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-neutral-600 dark:text-neutral-400">
                          {milestone.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-10 text-center">
            Meet Our Team
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="border-2 border-neutral-200 dark:border-neutral-700 hover:border-primary-500 transition-colors">
                <CardContent className="p-6 text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                    {member.image}
                  </div>
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {member.role}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <Card className="mb-16 border-2 border-neutral-200 dark:border-neutral-700 bg-gradient-to-br from-primary-50 to-purple-50 dark:from-neutral-800 dark:to-neutral-800">
          <CardContent className="p-10">
            <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-8 text-center">
              Why Choose SDStore?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2">Free Shipping</h3>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Free delivery on orders over $50
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2">Secure Shopping</h3>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Your data is safe and encrypted
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HeadphonesIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2">24/7 Support</h3>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Always here to help you
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <Card className="border-2 border-primary-500 bg-gradient-to-r from-primary-500 to-purple-600">
          <CardContent className="p-10 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Start Shopping?
            </h2>
            <p className="text-lg mb-6 opacity-90">
              Join thousands of happy customers and discover amazing products today!
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/products">
                <Button size="lg" className="bg-white text-primary-600 hover:bg-neutral-100">
                  Browse Products
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Contact Us
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
