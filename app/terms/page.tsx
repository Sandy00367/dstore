import { Card, CardContent } from '@/components/ui/Card';
import { FileText, Scale, ShoppingBag, CreditCard, Package, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <FileText className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-neutral-900 dark:text-white mb-4">
            Terms of Service
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Last Updated: June 17, 2026
          </p>
        </div>

        {/* Quick Summary */}
        <Card className="border-2 border-primary-500 bg-gradient-to-br from-primary-50 to-purple-50 dark:from-neutral-800 dark:to-neutral-800 mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
              Agreement to Terms
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 mb-4">
              By accessing and using SDStore, you agree to be bound by these Terms of Service. 
              Please read them carefully before making any purchases or using our services.
            </p>
            <div className="flex items-center gap-2 text-sm text-primary-600 dark:text-primary-400">
              <AlertCircle className="w-5 h-5" />
              <span className="font-semibold">If you do not agree to these terms, please do not use our services.</span>
            </div>
          </CardContent>
        </Card>

        {/* Terms Content */}
        <Card className="border-2 border-neutral-200 dark:border-neutral-700 mb-8">
          <CardContent className="p-8 prose dark:prose-invert max-w-none">
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
              <Scale className="w-6 h-6 text-primary-600" />
              Acceptance of Terms
            </h2>
            <p>
              These Terms of Service ("Terms") govern your access to and use of the SDStore website, 
              mobile application, and services (collectively, the "Services"). By creating an account, 
              making a purchase, or otherwise using our Services, you agree to these Terms.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8">
              Eligibility
            </h2>
            <p>To use our Services, you must:</p>
            <ul>
              <li>Be at least 18 years of age or have parental consent</li>
              <li>Have the legal capacity to enter into binding contracts</li>
              <li>Not be prohibited from using our Services under applicable laws</li>
              <li>Provide accurate and complete account information</li>
            </ul>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8 flex items-center gap-2">
              <ShoppingBag className="w-6 h-6 text-primary-600" />
              Account Registration
            </h2>
            <p>When you create an account with SDStore:</p>
            <ul>
              <li>You are responsible for maintaining the security of your account and password</li>
              <li>You must provide accurate, current, and complete information</li>
              <li>You must update your information promptly if it changes</li>
              <li>You are responsible for all activities that occur under your account</li>
              <li>You must notify us immediately of any unauthorized use</li>
            </ul>
            <p>We reserve the right to suspend or terminate accounts that violate these Terms.</p>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8 flex items-center gap-2">
              <CreditCard className="w-6 h-6 text-primary-600" />
              Orders and Payment
            </h2>
            <p><strong>Pricing:</strong> All prices are in USD and subject to change without notice. We reserve the right to correct pricing errors.</p>
            <p><strong>Payment:</strong> Payment is required at the time of purchase. We accept major credit cards, PayPal, and other payment methods as displayed.</p>
            <p><strong>Order Confirmation:</strong> Receipt of an order confirmation does not guarantee acceptance of your order. We reserve the right to refuse or cancel any order.</p>
            <p><strong>Taxes:</strong> Applicable taxes will be calculated and added at checkout based on your shipping address.</p>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8 flex items-center gap-2">
              <Package className="w-6 h-6 text-primary-600" />
              Shipping and Delivery
            </h2>
            <p><strong>Shipping Times:</strong> Estimated delivery times are provided at checkout and begin from the date of shipment, not the date of order.</p>
            <p><strong>Shipping Costs:</strong> Shipping charges are calculated based on weight, destination, and shipping method selected.</p>
            <p><strong>Risk of Loss:</strong> All items purchased are made pursuant to a shipment contract. Risk of loss and title pass to you upon delivery to the carrier.</p>
            <p><strong>Delays:</strong> We are not responsible for delays caused by carriers, customs, or events beyond our control.</p>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8">
              Returns and Refunds
            </h2>
            <p><strong>Return Window:</strong> Most items can be returned within 30 days of delivery for a refund or exchange.</p>
            <p><strong>Return Conditions:</strong> Items must be:</p>
            <ul>
              <li>Unused and in original condition</li>
              <li>In original packaging with all tags attached</li>
              <li>Accompanied by proof of purchase</li>
            </ul>
            <p><strong>Non-Returnable Items:</strong> Certain items cannot be returned for hygiene or safety reasons (see our Returns Policy for details).</p>
            <p><strong>Refund Processing:</strong> Refunds will be issued to the original payment method within 5-7 business days of receiving your return.</p>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8">
              Product Information
            </h2>
            <p>We strive to provide accurate product information, including:</p>
            <ul>
              <li>Product descriptions and specifications</li>
              <li>Pricing and availability</li>
              <li>Images and colors</li>
            </ul>
            <p>
              However, we do not warrant that product descriptions, images, or other content are accurate, complete, 
              or error-free. Colors may vary due to monitor settings. We reserve the right to correct errors and 
              update information at any time.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8">
              Prohibited Uses
            </h2>
            <p>You agree not to:</p>
            <ul>
              <li>Use the Services for any illegal purpose</li>
              <li>Violate any applicable laws or regulations</li>
              <li>Infringe on intellectual property rights</li>
              <li>Transmit harmful code or viruses</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Interfere with the proper functioning of the Services</li>
              <li>Impersonate any person or entity</li>
              <li>Collect user data without consent</li>
            </ul>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8">
              Intellectual Property
            </h2>
            <p>
              All content on SDStore, including text, graphics, logos, images, and software, is the property of 
              SDStore or its licensors and is protected by copyright, trademark, and other intellectual property laws.
            </p>
            <p>You may not:</p>
            <ul>
              <li>Copy, modify, or distribute our content without permission</li>
              <li>Use our trademarks or branding without authorization</li>
              <li>Remove copyright or proprietary notices</li>
            </ul>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8">
              Limitation of Liability
            </h2>
            <p>
              To the fullest extent permitted by law, SDStore shall not be liable for any indirect, incidental, 
              special, consequential, or punitive damages, including loss of profits, data, or other intangible losses.
            </p>
            <p>Our total liability shall not exceed the amount you paid for the product or service in question.</p>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8">
              Indemnification
            </h2>
            <p>
              You agree to indemnify and hold harmless SDStore and its officers, directors, employees, and agents 
              from any claims, damages, losses, liabilities, and expenses arising from your use of the Services or 
              violation of these Terms.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8">
              Dispute Resolution
            </h2>
            <p>
              Any disputes arising from these Terms or your use of the Services shall be resolved through binding 
              arbitration in accordance with the rules of the American Arbitration Association.
            </p>
            <p>
              You agree to waive your right to participate in a class action lawsuit or class-wide arbitration.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8">
              Governing Law
            </h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of the State of New York, 
              without regard to its conflict of law provisions.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8">
              Changes to Terms
            </h2>
            <p>
              We reserve the right to modify these Terms at any time. Changes will be effective immediately upon 
              posting to the website. Your continued use of the Services after changes are posted constitutes 
              acceptance of the modified Terms.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8">
              Contact Information
            </h2>
            <p>If you have questions about these Terms, please contact us:</p>
            <ul className="list-none">
              <li><strong>Email:</strong> legal@sdstore.com</li>
              <li><strong>Phone:</strong> +1 (555) 123-4567</li>
              <li><strong>Address:</strong> 123 Commerce St, New York, NY 10001</li>
            </ul>
          </CardContent>
        </Card>

        {/* Related Links */}
        <div className="grid md:grid-cols-2 gap-6">
          <Link href="/privacy">
            <Card className="border-2 border-neutral-200 dark:border-neutral-700 hover:border-primary-500 transition-colors h-full">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">
                  Privacy Policy
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Learn how we protect and use your personal information
                </p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/faq">
            <Card className="border-2 border-neutral-200 dark:border-neutral-700 hover:border-primary-500 transition-colors h-full">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">
                  FAQ
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Find answers to frequently asked questions
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
