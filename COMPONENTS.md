# 🧩 SDStore Component Library

Complete documentation for all UI components built in Phase 1.

## Table of Contents
- [Button](#button)
- [Input](#input)
- [Card](#card)
- [Modal](#modal)
- [Alert](#alert)
- [Loader](#loader)
- [Dropdown](#dropdown)
- [EmptyState](#emptystate)

---

## Button

Versatile button component with multiple variants and states.

### Import
```tsx
import { Button } from '@/components/ui';
```

### Props
```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  // All native button props (onClick, disabled, etc.)
}
```

### Examples

```tsx
// Basic usage
<Button>Click Me</Button>

// With variants
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Delete</Button>

// With sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>

// With loading state
<Button isLoading={true}>Processing...</Button>

// With icons
<Button leftIcon={<ShoppingCart />}>Add to Cart</Button>
<Button rightIcon={<ArrowRight />}>Next</Button>

// Full width
<Button fullWidth>Full Width Button</Button>
```

---

## Input

Form input component with label, error handling, and icons.

### Import
```tsx
import { Input } from '@/components/ui';
```

### Props
```typescript
interface InputProps {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  // All native input props (type, placeholder, value, onChange, etc.)
}
```

### Examples

```tsx
// Basic usage
<Input placeholder="Enter text" />

// With label
<Input label="Email Address" type="email" />

// With error
<Input 
  label="Password" 
  type="password"
  error="Password must be at least 8 characters"
/>

// With helper text
<Input 
  label="Username"
  helperText="Choose a unique username"
/>

// With icons
<Input 
  leftIcon={<SearchIcon />}
  placeholder="Search products..."
/>

<Input 
  type="password"
  rightIcon={<EyeIcon />}
/>

// Controlled input
const [value, setValue] = useState('');
<Input 
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>
```

---

## Card

Container component with header, content, and footer sections.

### Import
```tsx
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui';
```

### Props
```typescript
interface CardProps {
  variant?: 'default' | 'bordered' | 'elevated';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}
```

### Examples

```tsx
// Basic card
<Card>
  <CardContent>Simple card content</CardContent>
</Card>

// Full card with all sections
<Card variant="elevated">
  <CardHeader>
    <CardTitle>Product Name</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Product description goes here...</p>
  </CardContent>
  <CardFooter>
    <Button>Buy Now</Button>
  </CardFooter>
</Card>

// Bordered variant
<Card variant="bordered" padding="lg">
  <CardContent>Content with large padding</CardContent>
</Card>

// Card with no padding (for images)
<Card padding="none">
  <img src="/product.jpg" alt="Product" />
  <CardContent>Product details</CardContent>
</Card>
```

---

## Modal

Dialog/modal component with backdrop and animations.

### Import
```tsx
import { Modal } from '@/components/ui';
```

### Props
```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showCloseButton?: boolean;
  children: React.ReactNode;
}
```

### Examples

```tsx
// Basic modal
const [isOpen, setIsOpen] = useState(false);

<Button onClick={() => setIsOpen(true)}>Open Modal</Button>

<Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Modal Title">
  <p>Modal content goes here</p>
  <Button onClick={() => setIsOpen(false)}>Close</Button>
</Modal>

// Large modal
<Modal isOpen={isOpen} onClose={() => {}} size="lg">
  <div>Large modal content</div>
</Modal>

// Modal without close button
<Modal 
  isOpen={isOpen} 
  onClose={() => {}} 
  showCloseButton={false}
  title="Confirm Action"
>
  <p>Are you sure you want to continue?</p>
  <div className="flex gap-2 mt-4">
    <Button variant="danger">Confirm</Button>
    <Button variant="outline">Cancel</Button>
  </div>
</Modal>
```

---

## Alert

Notification/alert component for different message types.

### Import
```tsx
import { Alert } from '@/components/ui';
```

### Props
```typescript
interface AlertProps {
  variant?: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  onClose?: () => void;
  children: React.ReactNode;
}
```

### Examples

```tsx
// Info alert
<Alert variant="info" title="Information">
  This is an informational message.
</Alert>

// Success alert
<Alert variant="success" title="Success!">
  Your order has been placed successfully.
</Alert>

// Warning alert
<Alert variant="warning" title="Warning">
  Your session will expire in 5 minutes.
</Alert>

// Error alert
<Alert variant="error" title="Error">
  Failed to process payment. Please try again.
</Alert>

// Dismissible alert
const [show, setShow] = useState(true);

{show && (
  <Alert 
    variant="info" 
    onClose={() => setShow(false)}
  >
    Click the X to dismiss this alert.
  </Alert>
)}
```

---

## Loader

Loading indicator with multiple variants.

### Import
```tsx
import { Loader, LoadingScreen } from '@/components/ui';
```

### Props
```typescript
interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'spinner' | 'dots' | 'pulse';
  className?: string;
}
```

### Examples

```tsx
// Spinner (default)
<Loader variant="spinner" size="md" />

// Dots animation
<Loader variant="dots" size="lg" />

// Pulse animation
<Loader variant="pulse" size="sm" />

// In a button
<Button disabled>
  <Loader size="sm" /> Loading...
</Button>

// Full screen loading
<LoadingScreen text="Loading products..." />

// Custom loading screen
{isLoading && (
  <div className="flex items-center justify-center h-screen">
    <div className="text-center">
      <Loader size="lg" />
      <p className="mt-4">Please wait...</p>
    </div>
  </div>
)}
```

---

## Dropdown

Dropdown menu component with flexible trigger and content.

### Import
```tsx
import { Dropdown } from '@/components/ui';
```

### Props
```typescript
interface DropdownProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: 'left' | 'right';
  className?: string;
}
```

### Examples

```tsx
// Basic dropdown
<Dropdown trigger={<Button>Open Menu</Button>}>
  <div className="p-2">
    <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">
      Option 1
    </button>
    <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">
      Option 2
    </button>
  </div>
</Dropdown>

// User menu
<Dropdown 
  trigger={<Avatar src="/user.jpg" />}
  align="right"
>
  <div className="p-2">
    <a href="/profile" className="block px-4 py-2">Profile</a>
    <a href="/settings" className="block px-4 py-2">Settings</a>
    <hr className="my-2" />
    <button className="block w-full text-left px-4 py-2 text-red-600">
      Logout
    </button>
  </div>
</Dropdown>
```

---

## EmptyState

Component for displaying empty states in lists or tables.

### Import
```tsx
import { EmptyState } from '@/components/ui';
```

### Props
```typescript
interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}
```

### Examples

```tsx
// Basic empty state
<EmptyState 
  title="No products found"
  description="Try adjusting your search or filters"
/>

// With icon
<EmptyState 
  icon={<ShoppingBagIcon className="w-16 h-16" />}
  title="Your cart is empty"
  description="Add some products to get started"
/>

// With action
<EmptyState 
  title="No orders yet"
  description="Start shopping to place your first order"
  action={{
    label: "Browse Products",
    onClick: () => router.push('/products')
  }}
/>

// In a conditional render
{products.length === 0 ? (
  <EmptyState 
    title="No products"
    action={{ label: "Add Product", onClick: handleAdd }}
  />
) : (
  <ProductGrid products={products} />
)}
```

---

## Component Composition Examples

### Login Form
```tsx
<Card variant="elevated" className="max-w-md mx-auto">
  <CardHeader>
    <CardTitle>Login to SDStore</CardTitle>
  </CardHeader>
  <CardContent>
    <Input 
      label="Email"
      type="email"
      placeholder="you@example.com"
      className="mb-4"
    />
    <Input 
      label="Password"
      type="password"
      className="mb-4"
    />
    <Button fullWidth>Login</Button>
  </CardContent>
</Card>
```

### Product Card
```tsx
<Card variant="bordered">
  <img src="/product.jpg" alt="Product" className="w-full" />
  <CardContent>
    <h3 className="font-semibold text-lg">Product Name</h3>
    <p className="text-neutral-600">$29.99</p>
  </CardContent>
  <CardFooter>
    <Button fullWidth leftIcon={<CartIcon />}>
      Add to Cart
    </Button>
  </CardFooter>
</Card>
```

### Confirmation Dialog
```tsx
<Modal isOpen={isOpen} onClose={onClose} title="Confirm Delete">
  <Alert variant="warning" title="Warning">
    This action cannot be undone.
  </Alert>
  <p className="mt-4">Are you sure you want to delete this item?</p>
  <div className="flex gap-2 mt-6">
    <Button variant="danger" fullWidth>Delete</Button>
    <Button variant="outline" fullWidth onClick={onClose}>
      Cancel
    </Button>
  </div>
</Modal>
```

---

## Styling & Customization

All components accept a `className` prop for custom styling:

```tsx
<Button className="mt-4 shadow-xl">Custom Styled</Button>
<Card className="border-2 border-blue-500">Custom Border</Card>
```

## Dark Mode

All components automatically support dark mode through Tailwind's dark mode classes. The theme is controlled by the ThemeProvider.

```tsx
// Components automatically adapt to dark mode
<div className="bg-white dark:bg-neutral-800">
  <Button>Adapts to theme</Button>
</div>
```

---

**Documentation Version:** 1.0  
**Last Updated:** Phase 1 Complete  
**Next:** Phase 2 components (ProductCard, Navbar, Footer, etc.)
