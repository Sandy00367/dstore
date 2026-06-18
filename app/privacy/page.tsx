import { Card, CardContent } from '@/components/ui/Card';
import { Shield, Lock, Eye, Database, UserCheck, Mail } from 'lucide-react';
import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-neutral-900 dark:text-white mb-4">
            Privacy Policy
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Last Updated: June 17, 2026
          </p>
        </div>

        {/* Quick Summary */}
        <Card className="border-2 border-primary-500 bg-gradient-to-br from-primary-50 to-purple-50 dark:from-neutral-800 dark:to-neutral-800 mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
              Your Privacy Matters
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 mb-4">
              At SDStore, we are committed to protecting your privacy and personal information. 
              This policy explains what information we collect, how we use it, and your rights regarding your data.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-primary-600" />
                <span className="text-sm font-semibold">Secure Storage</span>
              </div>
              <div className="flex items-center gap-2">
                <Eye className="w-5 h-5 text-primary-600" />
                <span className="text-sm font-semibold">No Data Selling</span>
              </div>
              <div className="flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-primary-600" />
                <span className="text-sm font-semibold">Your Control</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Policy Content */}
        <Card className="border-2 border-neutral-200 dark:border-neutral-700 mb-8">
          <CardContent className="p-8 prose dark:prose-invert max-w-none">
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
              <Database className="w-6 h-6 text-primary-600" />
              Information We Collect
            </h2>
            <p>We collect information that you provide directly to us, including:</p>
            <ul>
              <li><strong>Account Information:</strong> Name, email address, password, phone number</li>
              <li><strong>Payment Information:</strong> Credit card details, billing address (processed securely)</li>
              <li><strong>Shipping Information:</strong> Delivery addresses, contact information</li>
              <li><strong>Order History:</strong> Products purchased, order details, preferences</li>
              <li><strong>Communications:</strong> Customer support messages, reviews, feedback</li>
            </ul>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8">
              How We Use Your Information
            </h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Process and fulfill your orders</li>
              <li>Communicate with you about your orders and account</li>
              <li>Provide customer support and respond to your inquiries</li>
              <li>Send you marketing communications (with your consent)</li>
              <li>Improve our products, services, and website</li>
              <li>Prevent fraud and ensure platform security</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8">
              Information Sharing
            </h2>
            <p>We do not sell your personal information. We may share your information with:</p>
            <ul>
              <li><strong>Service Providers:</strong> Payment processors, shipping carriers, email services</li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
              <li><strong>Business Transfers:</strong> In connection with a merger or acquisition</li>
            </ul>
            <p>All third parties are required to maintain the confidentiality and security of your information.</p>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8">
              Data Security
            </h2>
            <p>We implement appropriate technical and organizational measures to protect your personal information:</p>
            <ul>
              <li>SSL encryption for all data transmission</li>
              <li>Secure storage with encryption at rest</li>
              <li>Regular security audits and updates</li>
              <li>Limited employee access to personal data</li>
              <li>PCI DSS compliance for payment processing</li>
            </ul>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8">
              Your Rights
            </h2>
            <p>You have the right to:</p>
            <ul>
              <li><strong>Access:</strong> Request a copy of your personal information</li>
              <li><strong>Correction:</strong> Update or correct inaccurate information</li>
              <li><strong>Deletion:</strong> Request deletion of your account and data</li>
              <li><strong>Opt-Out:</strong> Unsubscribe from marketing emails at any time</li>
              <li><strong>Data Portability:</strong> Request your data in a portable format</li>
            </ul>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8">
              Cookies and Tracking
            </h2>
            <p>We use cookies and similar technologies to:</p>
            <ul>
              <li>Remember your preferences and settings</li>
              <li>Keep you signed in to your account</li>
              <li>Analyze how you use our website</li>
              <li>Provide personalized content and recommendations</li>
            </ul>
            <p>You can control cookies through your browser settings.</p>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8">
              Children's Privacy
            </h2>
            <p>
              Our services are not directed to children under 13. We do not knowingly collect personal 
              information from children. If you believe we have collected information from a child, 
              please contact us immediately.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8">
              Changes to This Policy
            </h2>
            <p>
              We may update this privacy policy from time to time. We will notify you of any material 
              changes by posting the new policy on this page and updating the "Last Updated" date.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 mt-8 flex items-center gap-2">
              <Mail className="w-6 h-6 text-primary-600" />
              Contact Us
            </h2>
            <p>If you have questions about this privacy policy or our data practices, please contact us:</p>
            <ul className="list-none">
              <li><strong>Email:</strong> privacy@sdstore.com</li>
              <li><strong>Phone:</strong> +1 (555) 123-4567</li>
              <li><strong>Address:</strong> 123 Commerce St, New York, NY 10001</li>
            </ul>
          </CardContent>
        </Card>

        {/* Related Links */}
        <div className="grid md:grid-cols-2 gap-6">
          <Link href="/terms">
            <Card className="border-2 border-neutral-200 dark:border-neutral-700 hover:border-primary-500 transition-colors h-full">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">
                  Terms of Service
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Read our terms and conditions for using SDStore
                </p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/contact">
            <Card className="border-2 border-neutral-200 dark:border-neutral-700 hover:border-primary-500 transition-colors h-full">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">
                  Contact Support
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Have questions? Get in touch with our team
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
