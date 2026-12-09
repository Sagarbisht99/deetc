import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How DEETC collects, uses, shares and protects personal information submitted through this website.",
  alternates: { canonical: "/privacy" },
};

const UPDATED = "December 9, 2026";

const SECTIONS: LegalSection[] = [
  {
    id: "overview",
    heading: "1. Overview",
    paragraphs: [
      "Dee Technocrates & Consultants (“DEETC”, “we”, “us” or “our”) respects your privacy. This Privacy Policy explains what information we collect through this website (the “Site”), how we use it, who we share it with and the choices available to you.",
      "By using the Site you acknowledge the practices described in this policy. If you do not agree, please do not use the Site or submit information through it.",
    ],
  },
  {
    id: "information-we-collect",
    heading: "2. Information we collect",
    paragraphs: [
      "Information you provide to us. When you contact us, request a quote, subscribe to updates or submit a form, we may collect your name, job title, company, email address, phone number, country and the content of your message.",
      "Information collected automatically. When you visit the Site, our servers and analytics providers may collect technical information such as your IP address, browser type and version, device type, operating system, referring page, pages viewed and the dates and times of your visits.",
      "We do not intentionally collect special category data through the Site, and we ask that you do not include sensitive personal information in form submissions.",
    ],
  },
  {
    id: "how-we-use",
    heading: "3. How we use information",
    paragraphs: [
      "We use the information we collect to respond to enquiries and quote requests, to provide and improve the Site and our services, to communicate with you about products, technical updates and events where permitted, to maintain the security and integrity of the Site, and to comply with legal and regulatory obligations.",
      "We may also use aggregated or de-identified information for analytics, research and product development. Such information does not identify you personally.",
    ],
  },
  {
    id: "legal-bases",
    heading: "4. Legal bases for processing",
    paragraphs: [
      "Where applicable law requires a legal basis for processing personal information, we rely on: your consent; the performance of a contract or steps taken at your request before entering into a contract; our legitimate interests in operating and improving our business and the Site; and compliance with legal obligations.",
      "You may withdraw consent at any time where processing is based on consent, without affecting the lawfulness of processing carried out before withdrawal.",
    ],
  },
  {
    id: "cookies",
    heading: "5. Cookies and similar technologies",
    paragraphs: [
      "The Site may use cookies and similar technologies to remember your preferences, understand how the Site is used and improve performance. Strictly necessary cookies are required for the Site to function; analytics and preference cookies are used only where permitted by applicable law.",
      "You can control cookies through your browser settings. Blocking certain cookies may affect the functionality of the Site. Where required, we will ask for your consent before setting non-essential cookies.",
    ],
  },
  {
    id: "sharing",
    heading: "6. Sharing and disclosure",
    paragraphs: [
      "We do not sell your personal information. We may share information with service providers that perform services on our behalf — such as hosting, analytics, email delivery and customer relationship management — under contracts that restrict their use of the information.",
      "We may also disclose information where required by law or legal process, to protect our rights, property or safety, or in connection with a corporate transaction such as a merger, acquisition or sale of assets.",
    ],
  },
  {
    id: "retention",
    heading: "7. Data retention",
    paragraphs: [
      "We retain personal information only for as long as necessary to fulfil the purposes for which it was collected, including to satisfy legal, accounting or reporting requirements. Retention periods vary depending on the type of information and the context in which it was collected.",
      "When information is no longer required, we delete or anonymise it in accordance with our internal retention practices.",
    ],
  },
  {
    id: "security",
    heading: "8. Security",
    paragraphs: [
      "We maintain reasonable administrative, technical and physical safeguards designed to protect personal information against unauthorised access, loss, misuse or alteration. These measures are proportionate to the sensitivity of the information we hold.",
      "No method of transmission over the internet or method of electronic storage is completely secure. While we work to protect your information, we cannot guarantee absolute security.",
    ],
  },
  {
    id: "rights",
    heading: "9. Your rights and choices",
    paragraphs: [
      "Depending on your location, you may have the right to access, correct, update or delete personal information we hold about you, to object to or restrict certain processing, to request portability of your information, and to withdraw consent where processing is based on consent.",
      "You may also opt out of marketing communications at any time by using the unsubscribe link in our emails or by contacting us directly. To exercise any of these rights, please contact us using the details below. We may need to verify your identity before responding.",
    ],
  },
  {
    id: "transfers",
    heading: "10. International transfers",
    paragraphs: [
      "DEETC operates globally, and the information we collect may be transferred to or processed in countries other than the one in which you reside. Where we transfer personal information internationally, we use appropriate safeguards consistent with applicable data protection laws.",
    ],
  },
  {
    id: "children",
    heading: "11. Children's privacy",
    paragraphs: [
      "The Site is intended for a business audience and is not directed to children. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us and we will take appropriate steps to delete it.",
    ],
  },
  {
    id: "changes",
    heading: "12. Changes to this policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time to reflect changes in our practices or applicable law. When we do, we will revise the “Last updated” date at the top of this page. We encourage you to review this policy periodically.",
    ],
  },
  {
    id: "contact",
    heading: "13. Contact us",
    paragraphs: [
      "If you have questions about this Privacy Policy or wish to exercise your privacy rights, please contact us at info@deetc.in or write to Dee Technocrates & Consultants, 249, Nankari, IIT Kanpur, Uttar Pradesh 208016, India.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      updated={UPDATED}
      intro="This Privacy Policy describes how DEETC collects, uses and protects personal information when you visit this website, contact our team or request a quote."
      sections={SECTIONS}
      related={{ label: "Terms & Conditions", href: "/terms" }}
    />
  );
}
