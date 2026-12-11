import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal'

export const metadata: Metadata = {
  title: 'Privacy Policy | Stellarwiz',
  description: 'How Stellarwiz collects, uses, protects and shares personal information across its global accounting and finance outsourcing services.',
  alternates: { canonical: '/privacy/' },
  robots: { index: true, follow: true },
}

export default function Page() {
  return (
    <LegalPage
      title="Privacy policy"
      href="/privacy/"
      updated="11 December 2026"
      intro={[
        'At Stellarwiz, we recognise the importance of protecting personal, financial and confidential business information. As an international accounting and finance outsourcing service provider, we are committed to responsible data handling, confidentiality and information security.',
        'This policy explains how we collect, use, store, share and protect personal information obtained through this website, our business communications and our professional service engagements.',
      ]}
      sections={[
        {
          h: '1. Who we are',
          p: [
            'This website is operated by Stellarwiz Global Solutions Pvt. Ltd. ("Stellarwiz", "we", "us"), an accounting and finance outsourcing company with its delivery centre in Ahmedabad, Gujarat, India, and a UK office at 128 City Road, London EC1V 2NX, United Kingdom.',
            'For website enquiries and our own business operations, Stellarwiz is the data controller.',
          ],
        },
        {
          h: '2. Information we collect',
          list: [
            'Contact and business details you give us, such as your name, email address, phone or WhatsApp number, firm or company name and role.',
            'What you tell us about your needs: the services you are interested in, volumes, entity counts, quote checklist answers, consultation dates and messages.',
            'Accounting, financial, tax and payroll information we receive from clients under a signed engagement.',
            'Technical information such as IP address, browser type, the pages you visit and your approximate country (used to show the right country site).',
            'Records of our communications with you, and your cookie preferences.',
          ],
        },
        {
          h: '3. How we use it',
          list: [
            'To reply to enquiries, prepare quotations and arrange consultations and free trials.',
            'To provide bookkeeping, accounting, tax, payroll and other outsourcing services.',
            'To manage client relationships and meet our contractual obligations.',
            'To process financial and accounting information on our clients’ documented instructions.',
            'To run, secure and improve this website.',
            'To meet legal, regulatory and professional obligations.',
            'To send relevant service information where the law allows. You can opt out at any time.',
          ],
        },
        {
          h: '4. Lawful basis',
          p: [
            'Where data protection law requires a lawful basis, we rely on: steps taken at your request before entering into a contract and performance of that contract; our legitimate interests in responding to business enquiries and running our business; compliance with legal obligations; and, where needed, your consent. Where we rely on consent, you can withdraw it at any time.',
          ],
        },
        {
          h: '5. Controller and processor roles',
          p: [
            'Stellarwiz is the data controller for website enquiries, business communications and its own commercial operations.',
            'When we process accounting, payroll, financial or other personal information on behalf of a client, we act as a data processor (or sub-processor) under the client’s documented instructions and our engagement terms, including a data processing agreement where required.',
          ],
        },
        {
          h: '6. How website enquiries are handled',
          p: [
            'When you submit a form on this website, your details are sent securely to our business development inbox (sales@stellarwiz.com) and, where enabled, to our customer relationship system. If you start a WhatsApp chat, that conversation is handled through WhatsApp under its own privacy terms.',
            'We use carefully selected service providers to run the website and deliver enquiries, including website hosting and content delivery (Vercel) and transactional email delivery. They process data only on our instructions.',
          ],
        },
        {
          h: '7. International data protection and transfers',
          p: [
            'Our outsourcing operations involve processing or authorised access to information across jurisdictions, including India, the United Kingdom and the countries our clients are based in. Depending on the engagement, we address the requirements of applicable laws, which may include:',
          ],
          list: [
            'UK General Data Protection Regulation and the Data Protection Act 2018',
            'EU General Data Protection Regulation',
            'Canada’s Personal Information Protection and Electronic Documents Act and applicable provincial laws',
            'Australia’s Privacy Act 1988 and the Australian Privacy Principles',
            'New Zealand Privacy Act 2020',
            'Hong Kong Personal Data (Privacy) Ordinance',
            'UAE Personal Data Protection Law and applicable free zone regulations',
            'Applicable United States federal and state privacy laws',
            'India’s Digital Personal Data Protection Act, 2023 and its rules',
          ],
          after: ['Where a transfer needs extra safeguards, such as the UK International Data Transfer Agreement or the EU Standard Contractual Clauses, we put appropriate contractual and organisational measures in place.'],
        },
        {
          h: '8. Security and confidentiality',
          p: ['We protect information with technical and organisational measures appropriate to each engagement, including:'],
          list: [
            'ISO 27001 certified information security management',
            'Role-based access controls, authentication and access management',
            'Confidentiality agreements and an NDA before any client work starts',
            'Secure data transfer procedures and client-approved accounting and communication platforms',
            'Firewalls, VPN access, encryption and data-loss prevention',
            'Disabled USB drives, removable media and printers on workstations; logged staff activity',
            'Staff awareness training, backups and business continuity arrangements where applicable',
          ],
        },
        {
          h: '9. Sharing',
          p: [
            'We share personal information only with authorised employees, approved service providers and technology partners, professional advisers, and regulators or authorities where the law requires or permits it. Service providers are bound by confidentiality and data protection obligations.',
            'We do not sell personal information.',
          ],
        },
        {
          h: '10. How long we keep it',
          p: [
            'We keep personal information only as long as needed for the purpose it was collected for, and to meet statutory, contractual and professional requirements. Enquiries that do not lead to an engagement are normally deleted within 24 months. Information we no longer need is securely deleted or anonymised.',
          ],
        },
        {
          h: '11. Your rights',
          p: ['Depending on where you live, you may have the right to:'],
          list: [
            'access the personal information we hold about you',
            'ask us to correct inaccurate information',
            'ask us to delete your information',
            'restrict or object to certain processing',
            'receive your information in a portable format',
            'withdraw consent',
            'complain to your data protection regulator, such as the Information Commissioner’s Office (ICO) in the UK',
          ],
          after: ['To make a request, email malhar@stellarwiz.com. We will reply within the time the law requires.'],
        },
        {
          h: '12. Cookies',
          p: ['This website uses a small number of essential cookies and, only if you accept them, analytics cookies from Google Analytics and Microsoft Clarity that help us understand how the site is used (including heatmaps and anonymised session recordings). We do not send your name, email or form answers to these tools. See our cookie policy for the full list and how to change your choice.'],
        },
        {
          h: '13. Other websites',
          p: ['This website links to other websites and platforms, such as LinkedIn, Google and WhatsApp. We are not responsible for their privacy practices.'],
        },
        {
          h: '14. Changes to this policy',
          p: ['We may update this policy to reflect changes in law, technology or how we operate. The latest version is always published on this page with its date.'],
        },
        {
          h: '15. Contact us',
          p: ['Questions about this policy, your personal information or your rights: email malhar@stellarwiz.com or write to Stellarwiz, 128 City Road, London EC1V 2NX, United Kingdom.'],
        },
      ]}
    />
  )
}
