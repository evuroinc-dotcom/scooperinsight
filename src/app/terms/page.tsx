import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function TermsOfUsePage() {
  return (
    <div className="flex-grow max-w-4xl mx-auto px-6 py-8 w-full">
      <div className="mb-8">
          <Button asChild variant="outline">
              <Link href="/">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Demo
              </Link>
          </Button>
      </div>
      <div className="prose dark:prose-invert max-w-none">
        <h1>ScooperInsight ® Copyright & Trademark Statement</h1>
        <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

        <h2>Copyright Notice</h2>
        <p>© {new Date().getFullYear()} ScooperInsight ® Inc. All rights reserved.</p>
        <p>All content, designs, hardware schematics, software code, branding assets, and documentation available through the ScooperInsight ® platform—including ScooperLeash™, EVURODOGWALKER™, and related applications—are the exclusive property of ScooperInsight ® Inc. Unauthorized reproduction, distribution, modification, or transmission of any materials, in whole or in part, is strictly prohibited without prior written consent.</p>

        <h2>Trademark Notice</h2>
        <p>ScooperInsight ®, ScooperLeash™, EVURODOGWALKER™, InsureChime™, PitchTube™, and all associated logos, product names, and brand identifiers are trademarks or registered trademarks of ScooperInsight ® Inc. in the United States and other jurisdictions. Any unauthorized use, imitation, or misrepresentation of these marks is expressly forbidden and may result in legal action under applicable trademark laws.</p>

        <h2>Usage Guidelines</h2>
        <ul>
          <li>Third parties may reference ScooperInsight ® trademarks solely for descriptive purposes, provided such use does not imply sponsorship, endorsement, or affiliation.</li>
          <li>ScooperInsight ® trademarks must always be used in their exact form and accompanied by the ® symbol where appropriate.</li>
          <li>Any derivative branding, co‑marketing, or licensing must be approved in writing by ScooperInsight ® Inc.</li>
        </ul>

        <h2>Reservation of Rights</h2>
        <p>ScooperInsight ® Inc. actively monitors and enforces its intellectual property rights. All rights not expressly granted herein are reserved.</p>

      </div>
    </div>
  );
}
