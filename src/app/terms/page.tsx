
import Header from '@/components/app/header';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function TermsOfUsePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
      <Header />
      <main className="flex-grow max-w-4xl mx-auto px-6 py-8 w-full">
        <div className="mb-8">
            <Button asChild variant="outline">
                <Link href="/">
                    <ArrowLeft className="mr-2" />
                    Back to Demo
                </Link>
            </Button>
        </div>
        <div className="prose dark:prose-invert max-w-none">
          <h1>Terms of Use</h1>
          <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

          <h2>1. Introduction</h2>
          <p>Welcome to Scooperleash™ USA LLC ("we", "our", "us"). These Terms of Use govern your use of our application and services. By accessing or using our service, you agree to be bound by these terms.</p>

          <h2>2. Use of Our Service</h2>
          <p>You agree to use our service for its intended purpose of simulating pet health analysis. You must not use the service for any illegal or unauthorized purpose. You agree to comply with all laws, rules, and regulations applicable to your use of the service.</p>

          <h2>3. Intellectual Property</h2>
          <p>The service and its original content, features, and functionality are and will remain the exclusive property of EVURO and its licensors. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of EVURO.</p>

          <h2>4. Data and Content</h2>
          <p>Our service allows you to simulate the generation of health data. This data is for wellness check purposes only and should not be considered as actual medical advice. EVURO is not responsible for any decisions made based on this simulated data.</p>

          <h2>5. Limitation of Liability</h2>
          <p>In no event shall EVURO, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the service.</p>
          
          <h2>6. Governing Law</h2>
          <p>These Terms shall be governed and construed in accordance with the laws of the United States, without regard to its conflict of law provisions.</p>
          
          <h2>7. Changes to Terms</h2>
          <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any changes by posting the new Terms of Use on this page.</p>

          <h2>8. Contact Us</h2>
          <p>If you have any questions about these Terms, please contact us at support@evuro.com.</p>
        </div>
      </main>
      <footer className="text-center text-muted-foreground text-sm p-4 border-t">
        <div className="flex justify-center items-center space-x-4">
          <span>© 2025 EVURO</span>
          <span className="text-gray-400">|</span>
          <Link href="/owner" className="hover:text-primary transition-colors">Owner Portal</Link>
          <span className="text-gray-400">|</span>
          <Link href="/walker" className="hover:text-primary transition-colors">Walker View</Link>
          <span className="text-gray-400">|</span>
          <Link href="/terms" className="hover:text-primary transition-colors">Terms of Use</Link>
          <span className="text-gray-400">|</span>
          <Link href="/privacy" className="hover:text-primary transition-colors">Privacy & Data Security</Link>
        </div>
      </footer>
    </div>
  );
}

    