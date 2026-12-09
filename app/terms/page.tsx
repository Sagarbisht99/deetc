import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms and conditions governing access to and use of the DEETC website.",
  alternates: { canonical: "/terms" },
};

const UPDATED = "December 9, 2026";

const SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    heading: "1. Acceptance of terms",
    paragraphs: [
      "These Terms and Conditions (“Terms”) govern your access to and use of the DEETC website and any related pages, content and services (collectively, the “Site”). The Site is operated by Dee Technocrates & Consultants (“DEETC”, “we”, “us” or “our”).",
      "By accessing or using the Site you agree to be bound by these Terms. If you do not agree with any part of these Terms, please do not use the Site.",
    ],
  },
  {
    id: "use-of-site",
    heading: "2. Permitted use of the site",
    paragraphs: [
      "You may use the Site only for lawful, informational purposes. You agree not to: (a) use the Site in any way that violates applicable laws or regulations; (b) attempt to gain unauthorised access to any part of the Site, its servers or connected systems; (c) interfere with or disrupt the operation or security of the Site; (d) scrape, crawl or harvest content by automated means without our prior written consent; or (e) use the Site to transmit malicious code, spam or misleading information.",
      "We may suspend or restrict access to the Site, in whole or in part, at any time and without notice, including where we believe these Terms have been breached.",
    ],
  },
  {
    id: "products-and-quotes",
    heading: "3. Products, specifications and quotations",
    paragraphs: [
      "Descriptions of DEETC products, technologies, specifications and capabilities on the Site are provided for general information only and do not constitute a binding offer, warranty or commitment to supply.",
      "All products, pricing, lead times and availability are subject to a separate written agreement, quotation or purchase order. We reserve the right to modify product designs, specifications and materials without notice, subject to the terms of any applicable agreement.",
    ],
  },
  {
    id: "intellectual-property",
    heading: "4. Intellectual property",
    paragraphs: [
      "The Site and all content on it — including text, graphics, logos, images, illustrations, video, software and the selection and arrangement of these elements — are owned by DEETC or its licensors and are protected by copyright, trademark and other intellectual property laws.",
      "The DEETC name, logo and product names are trademarks of DEETC. You may not copy, reproduce, modify, distribute or create derivative works from any part of the Site without our prior written permission.",
    ],
  },
  {
    id: "forward-looking",
    heading: "5. Forward-looking statements",
    paragraphs: [
      "The Site contains forward-looking statements regarding our technology, development timelines, manufacturing capacity, partnerships and commercial plans. These statements are based on current expectations and involve significant risks and uncertainties, and actual results may differ materially.",
      "We undertake no obligation to update any forward-looking statement, except as required by applicable law.",
    ],
  },
  {
    id: "third-party",
    heading: "6. Third-party links",
    paragraphs: [
      "The Site may contain links to third-party websites or resources. We provide these links for convenience only and do not control, endorse or assume responsibility for the content, policies or practices of any third party. You access third-party sites at your own risk and should review their terms and privacy policies.",
    ],
  },
  {
    id: "no-warranty",
    heading: "7. Disclaimer of warranties",
    paragraphs: [
      "The Site and all content are provided on an “as is” and “as available” basis without warranties of any kind, whether express, implied or statutory, including implied warranties of merchantability, fitness for a particular purpose, title and non-infringement.",
      "We do not warrant that the Site will be uninterrupted, error-free or secure, that defects will be corrected, or that the Site or its servers are free of viruses or other harmful components. We also do not warrant that any information on the Site is accurate, complete or current.",
    ],
  },
  {
    id: "liability",
    heading: "8. Limitation of liability",
    paragraphs: [
      "To the maximum extent permitted by law, DEETC and its directors, officers, employees and agents will not be liable for any indirect, incidental, special, consequential or punitive damages, or for any loss of profits, revenue, data or goodwill, arising out of or relating to your use of, or inability to use, the Site.",
      "This limitation applies even if we have been advised of the possibility of such damages. Our total liability for any claim relating to the Site will not exceed INR 10,000 (Indian Rupees ten thousand).",
    ],
  },
  {
    id: "indemnification",
    heading: "9. Indemnification",
    paragraphs: [
      "You agree to indemnify and hold harmless DEETC and its affiliates, officers, employees and agents from any claims, damages, losses, liabilities and expenses (including reasonable legal fees) arising out of your violation of these Terms or your misuse of the Site.",
    ],
  },
  {
    id: "governing-law",
    heading: "10. Governing law",
    paragraphs: [
      "These Terms are governed by the laws of India. Any dispute arising out of or relating to these Terms or the Site will be subject to the exclusive jurisdiction of the competent courts located in Kanpur, Uttar Pradesh.",
    ],
  },
  {
    id: "changes",
    heading: "11. Changes to these terms",
    paragraphs: [
      "We may update these Terms from time to time. When we do, we will revise the “Last updated” date at the top of this page. Your continued use of the Site after any change constitutes acceptance of the revised Terms, so we encourage you to review this page periodically.",
    ],
  },
  {
    id: "contact",
    heading: "12. Contact us",
    paragraphs: [
      "If you have any questions about these Terms, please contact us at info@deetc.in or write to Dee Technocrates & Consultants, 249, Nankari, IIT Kanpur, Uttar Pradesh 208016, India.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms & Conditions"
      updated={UPDATED}
      intro="These Terms and Conditions set out the rules for using the DEETC website and the information published on it. Please read them carefully before using the Site."
      sections={SECTIONS}
      related={{ label: "Privacy Policy", href: "/privacy" }}
    />
  );
}
