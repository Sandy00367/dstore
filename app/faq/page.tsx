'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ChevronDown, Search, Package, CreditCard, Truck, HelpCircle, Mail } from 'lucide-react';
import Link from 'next/link';

interface FAQ {
  question: string;
  answer: string;
  category: string;
}

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Topics', icon: HelpCircle },
    { id: 'orders', label: 'Orders & Shipping', icon: Package },
    { id: 'payment', label: 'Payment & Billing', icon: CreditCard },
    { id: 'returns', label: 'Returns & Refunds', icon: Truck },
    { id: 'account', label: 'Account & Privacy', icon: Mail },
  ];

  const faqs: FAQ[] = [
    {
      category: 'orders',
      question: 'How long does shipping take?',
      answer: 'Standard shipping typically takes 5-7 business days within the US. Express shipping (2-3 days) and next-day delivery are also available at checkout. International orders may take 10-15 business days depending on your location and customs clearance.',
    },
    {
      category: 'orders',
      question: 'Can I track my order?',
      answer: 'Yes! Once your order ships, you\'ll receive a tracking number via email. You can also track your order in real-time by logging into your account and visiting the Orders page, or by using our dedicated tracking page.',
    },
    {
      category: 'orders',
      question: 'Do you offer free shipping?',
      answer: 'We offer free standard shipping on all orders over $50 within the United States. For orders under $50, shipping costs $5.99. Express and international shipping rates vary.',
    },
    {
      category: 'payment',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, Mastercard, American Express, Discover), PayPal, Apple Pay, Google Pay, and Shop Pay. All payments are processed securely through encrypted connections.',
    },
    {
      category: 'payment',
      question: 'Is my payment information secure?',
      answer: 'Absolutely. We use industry-standard SSL encryption to protect your payment information. We never store your complete credit card details on our servers. All transactions are processed through secure, PCI-compliant payment gateways.',
    },
    {
      category: 'payment',
      question: 'Can I use multiple payment methods?',
      answer: 'Currently, we support one payment method per order. However, you can use gift cards or store credit in combination with any standard payment method.',
    },
    {
      category: 'returns',
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return policy for most items. Products must be unused, in original packaging, and in the same condition you received them. To initiate a return, visit your Orders page and select "Return Item" next to the product.',
    },
    {
      category: 'returns',
      question: 'How do I return an item?',
      answer: 'Log into your account, go to Orders, find the order containing the item you want to return, and click "Return Item." Print the prepaid return label, pack the item securely, and drop it off at any authorized shipping location.',
    },
    {
      category: 'returns',
      question: 'When will I receive my refund?',
      answer: 'Refunds are typically processed within 5-7 business days after we receive your return. The refund will be issued to your original payment method. Please allow an additional 5-10 business days for the refund to appear on your statement.',
    },
    {
      category: 'returns',
      question: 'Can I exchange an item?',
      answer: 'Yes! If you want to exchange an item for a different size, color, or model, initiate a return for the original item and place a new order for the replacement. This ensures you get the item you want as quickly as possible.',
    },
    {
      category: 'account',
      question: 'How do I create an account?',
      answer: 'Click the "Sign In" button in the top right corner, then select "Create Account." Fill in your email, create a password, and you\'re all set! You can also create an account during checkout.',
    },
    {
      category: 'account',
      question: 'I forgot my password. What should I do?',
      answer: 'Click "Sign In" and then select "Forgot Password?" Enter your email address and we\'ll send you a password reset link. Follow the instructions in the email to create a new password.',
    },
    {
      category: 'account',
      question: 'How do I update my account information?',
      answer: 'Log into your account and go to the Profile page. From there you can update your personal information, saved addresses, payment methods, and communication preferences.',
    },
    {
      category: 'account',
      question: 'Is my personal information secure?',
      answer: 'Yes. We take your privacy seriously and use industry-standard security measures to protect your personal information. We never sell your data to third parties. Read our Privacy Policy for complete details.',
    },
    {
      category: 'orders',
      question: 'Can I change or cancel my order?',
      answer: 'Orders can be modified or cancelled within 1 hour of placement. After that, our system begins processing your order for shipment. Contact customer support immediately if you need to make changes.',
    },
    {
      category: 'payment',
      question: 'Do you offer gift cards?',
      answer: 'Yes! We offer digital gift cards in denominations of $25, $50, $100, and $200. Gift cards are delivered via email and never expire. They can be used for any purchase on our site.',
    },
    {
      category: 'orders',
      question: 'Do you ship internationally?',
      answer: 'Yes, we ship to over 25 countries worldwide. International shipping rates and delivery times vary by destination. Customs fees and import duties are the responsibility of the customer.',
    },
    {
      category: 'returns',
      question: 'What items cannot be returned?',
      answer: 'For hygiene reasons, we cannot accept returns on opened personal care items, underwear, or earrings. Digital products and gift cards are also non-returnable. Sale items marked as "Final Sale" cannot be returned.',
    },
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900">
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 dark:text-white mb-4">
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-purple-600">Questions</span>
          </h1>
          <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto mb-8">
            Find answers to common questions about orders, shipping, returns, and more.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for answers..."
                className="w-full pl-12 pr-4 py-4 text-lg border-2 border-neutral-300 dark:border-neutral-700 rounded-xl focus:border-primary-500 focus:outline-none dark:bg-neutral-900 dark:text-white shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-3 mb-10 justify-center">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-primary-600 to-purple-600 text-white shadow-lg scale-105'
                    : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700 border-2 border-neutral-200 dark:border-neutral-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                {category.label}
              </button>
            );
          })}
        </div>

        {/* FAQ List */}
        {filteredFAQs.length > 0 ? (
          <div className="space-y-4 mb-12">
            {filteredFAQs.map((faq, index) => (
              <Card 
                key={index}
                className="border-2 border-neutral-200 dark:border-neutral-700 hover:border-primary-500 transition-colors"
              >
                <CardContent className="p-0">
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full text-left p-6 flex items-center justify-between gap-4"
                  >
                    <span className="text-lg font-bold text-neutral-900 dark:text-white">
                      {faq.question}
                    </span>
                    <ChevronDown 
                      className={`w-6 h-6 text-neutral-500 flex-shrink-0 transition-transform ${
                        openIndex === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openIndex === index && (
                    <div className="px-6 pb-6">
                      <div className="pt-4 border-t border-neutral-200 dark:border-neutral-700">
                        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border-2 border-neutral-200 dark:border-neutral-700 mb-12">
            <CardContent className="p-12 text-center">
              <HelpCircle className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                No Results Found
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                We couldn't find any FAQs matching "{searchQuery}". Try a different search term or category.
              </p>
              <Button onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}>
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Still Need Help */}
        <Card className="border-2 border-primary-500 bg-gradient-to-r from-primary-500 to-purple-600">
          <CardContent className="p-10 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Still Have Questions?
            </h2>
            <p className="text-lg mb-6 opacity-90">
              Can't find the answer you're looking for? Our customer support team is here to help!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-white text-primary-600 hover:bg-neutral-100">
                  <Mail className="w-5 h-5 mr-2" />
                  Contact Support
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <Mail className="w-5 h-5 mr-2" />
                Live Chat
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
