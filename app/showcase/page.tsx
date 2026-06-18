'use client';

import { useState } from 'react';
import { 
  Button, 
  Input, 
  Card, 
  CardHeader, 
  CardTitle, 
  CardContent, 
  CardFooter,
  Modal,
  Alert,
  Loader,
  Dropdown,
  EmptyState 
} from '@/components/ui';

export default function ShowcasePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAlert, setShowAlert] = useState(true);
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-primary-50/20 to-secondary-50/20 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-secondary-600 dark:from-primary-400 dark:to-secondary-400">
              Component Showcase
            </span>
          </h1>
          <p className="text-xl text-neutral-600 dark:text-neutral-400">
            Interactive examples of all available components
          </p>
        </div>

        <div className="space-y-12">
          
          {/* Buttons Section */}
          <Card>
            <CardHeader className="border-b border-neutral-200 dark:border-neutral-700">
              <CardTitle className="text-2xl">Buttons</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-neutral-500 uppercase mb-3">Variants</h3>
                  <div className="flex flex-wrap gap-3">
                    <Button variant="primary">Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="danger">Danger</Button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-neutral-500 uppercase mb-3">Sizes</h3>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button size="sm">Small</Button>
                    <Button size="md">Medium</Button>
                    <Button size="lg">Large</Button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-neutral-500 uppercase mb-3">States</h3>
                  <div className="flex flex-wrap gap-3">
                    <Button isLoading>Loading</Button>
                    <Button disabled>Disabled</Button>
                    <Button fullWidth>Full Width Button</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Inputs Section */}
          <Card>
            <CardHeader className="border-b border-neutral-200 dark:border-neutral-700">
              <CardTitle className="text-2xl">Form Inputs</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Input 
                  label="Email Address" 
                  type="email" 
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Input 
                  label="Password" 
                  type="password" 
                  placeholder="••••••••"
                />
                <Input 
                  label="With Error" 
                  error="This field is required"
                  placeholder="Enter value"
                />
                <Input 
                  label="With Helper Text" 
                  helperText="We'll never share your email"
                  placeholder="example@email.com"
                />
              </div>
            </CardContent>
          </Card>

          {/* Cards Section */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card variant="default">
              <CardHeader>
                <CardTitle>Default Card</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Simple card with default styling
                </p>
              </CardContent>
            </Card>

            <Card variant="bordered">
              <CardHeader>
                <CardTitle>Bordered Card</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Card with visible border
                </p>
              </CardContent>
            </Card>

            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Elevated Card</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Card with shadow elevation
                </p>
              </CardContent>
              <CardFooter>
                <Button size="sm">Action</Button>
              </CardFooter>
            </Card>
          </div>

          {/* Alerts Section */}
          <Card>
            <CardHeader className="border-b border-neutral-200 dark:border-neutral-700">
              <CardTitle className="text-2xl">Alerts</CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <Alert variant="info" title="Information">
                This is an informational alert message.
              </Alert>
              <Alert variant="success" title="Success!">
                Your action was completed successfully.
              </Alert>
              <Alert variant="warning" title="Warning">
                Please review this important information.
              </Alert>
              {showAlert && (
                <Alert variant="error" title="Error" onClose={() => setShowAlert(false)}>
                  Something went wrong. Click the X to dismiss.
                </Alert>
              )}
            </CardContent>
          </Card>

          {/* Loaders Section */}
          <Card>
            <CardHeader className="border-b border-neutral-200 dark:border-neutral-700">
              <CardTitle className="text-2xl">Loading States</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div>
                  <p className="text-sm font-semibold mb-4">Spinner</p>
                  <Loader variant="spinner" size="lg" />
                </div>
                <div>
                  <p className="text-sm font-semibold mb-4">Dots</p>
                  <Loader variant="dots" size="lg" />
                </div>
                <div>
                  <p className="text-sm font-semibold mb-4">Pulse</p>
                  <Loader variant="pulse" size="lg" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Modal & Dropdown Section */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Modal Dialog</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                  Click the button to open a modal
                </p>
                <Button onClick={() => setIsModalOpen(true)}>
                  Open Modal
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Dropdown Menu</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                  Click to see dropdown options
                </p>
                <Dropdown
                  trigger={<Button variant="outline">Open Menu</Button>}
                >
                  <div className="p-2 space-y-1">
                    <button className="block w-full text-left px-4 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded">
                      Option 1
                    </button>
                    <button className="block w-full text-left px-4 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded">
                      Option 2
                    </button>
                    <button className="block w-full text-left px-4 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded">
                      Option 3
                    </button>
                  </div>
                </Dropdown>
              </CardContent>
            </Card>
          </div>

          {/* Empty State Section */}
          <Card>
            <CardHeader className="border-b border-neutral-200 dark:border-neutral-700">
              <CardTitle className="text-2xl">Empty State</CardTitle>
            </CardHeader>
            <CardContent>
              <EmptyState
                icon={
                  <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                }
                title="No items found"
                description="This is what users see when a list is empty"
                action={{
                  label: "Add Item",
                  onClick: () => alert('Add item clicked!')
                }}
              />
            </CardContent>
          </Card>

        </div>

        {/* Back Button */}
        <div className="mt-12 text-center">
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => window.location.href = '/'}
          >
            ← Back to Home
          </Button>
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Example Modal"
        size="md"
      >
        <p className="mb-4">This is an example modal dialog. You can put any content here.</p>
        <Alert variant="info">
          Press ESC or click outside to close
        </Alert>
        <div className="flex gap-2 mt-6">
          <Button onClick={() => setIsModalOpen(false)} fullWidth>
            Got it!
          </Button>
          <Button variant="outline" onClick={() => setIsModalOpen(false)} fullWidth>
            Cancel
          </Button>
        </div>
      </Modal>
    </div>
  );
}
