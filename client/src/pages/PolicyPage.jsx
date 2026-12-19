import { Helmet } from 'react-helmet-async';
import PageHero from '../components/PageHero';
import { COMPANY } from '../data/siteData';

/* ─── Policy Content ─────────────────────────────────────────────────────── */

const POLICIES = {
  privacy: {
    title: 'Privacy Policy',
    label: 'LEGAL & PRIVACY',
    summary: `How ${COMPANY.name} collects, uses, and protects your personal information in compliance with the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023.`,
    lastUpdated: 'July 2025',
    sections: [
      {
        heading: '1. Information We Collect',
        body: `We collect personal information you voluntarily provide when submitting construction enquiries, franchise applications, builder registrations, or contact forms. This includes your name, phone number, email address, plot/property details, and business information. We do not collect sensitive financial data through this website.`,
      },
      {
        heading: '2. Purpose of Collection',
        body: `Your information is used solely to: (a) respond to your enquiry or application; (b) share relevant project or business opportunity details; (c) communicate updates about your project or registration status; and (d) comply with applicable legal obligations. We do not use your data for unsolicited marketing without your consent.`,
      },
      {
        heading: '3. Legal Basis (DPDP Act, 2023)',
        body: `We process your personal data on the basis of your consent provided at the time of form submission, and where necessary, for the performance of a contract or pre-contractual steps at your request. You have the right to withdraw consent, access your data, correct inaccuracies, and request erasure, subject to applicable legal retention requirements.`,
      },
      {
        heading: '4. Data Sharing',
        body: `We do not sell, rent, or trade your personal information. Data may be shared with: (a) registered builders in your area solely for the purpose of preparing construction quotations; (b) franchise partners in your territory for business coordination; and (c) government or regulatory authorities when required by law. All parties are bound by confidentiality obligations.`,
      },
      {
        heading: '5. Data Security',
        body: `We implement reasonable technical and organisational measures to protect your personal data against unauthorised access, disclosure, alteration, or destruction, in accordance with the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011. However, no internet transmission is completely secure, and we cannot guarantee absolute security.`,
      },
      {
        heading: '6. Cookies & Analytics',
        body: `This website may use cookies and analytics tools to understand usage patterns and improve user experience. No personally identifiable information is collected through cookies without your knowledge. You may disable cookies through your browser settings; however, some website features may not function correctly.`,
      },
      {
        heading: '7. Retention',
        body: `We retain your personal data only for as long as necessary to fulfil the purposes for which it was collected, or as required by applicable law. Enquiry data is typically retained for a period of 3 years from the date of last interaction.`,
      },
      {
        heading: '8. Grievance Officer',
        body: `In accordance with the Information Technology Act, 2000 and rules thereunder, if you have any grievance regarding the processing of your personal data, you may contact our Grievance Officer at ${COMPANY.email}. We will endeavour to resolve your grievance within 30 days of receipt.`,
      },
      {
        heading: '9. Changes to This Policy',
        body: `We reserve the right to update this Privacy Policy at any time. Material changes will be notified on this page with a revised effective date. Continued use of this website after such changes constitutes your acceptance of the updated policy.`,
      },
    ],
  },

  terms: {
    title: 'Terms and Conditions',
    label: 'TERMS OF USE',
    summary: `General terms governing the use of the ${COMPANY.name} website, construction enquiries, and stated commitments. Please read carefully before using this website.`,
    lastUpdated: 'July 2025',
    sections: [
      {
        heading: '1. Acceptance of Terms',
        body: `By accessing or using this website, you agree to be bound by these Terms and Conditions and all applicable laws and regulations of India. If you do not agree, please discontinue use of this website immediately. These terms constitute a legally binding agreement between you and ${COMPANY.name}.`,
      },
      {
        heading: '2. Nature of Website Content',
        body: `The content on this website — including service descriptions, package specifications, elevation designs, cost calculator outputs, and stated commitments — is provided for general informational purposes only. All construction costs, timelines, warranties, and compensation terms are indicative and subject to the final approved written agreement executed between ${COMPANY.name} and the customer. Nothing on this website constitutes a binding offer or guarantee unless confirmed in a signed agreement.`,
      },
      {
        heading: '3. Intellectual Property',
        body: `All content on this website, including text, images, logos, design elements, and architectural concepts, is the intellectual property of ${COMPANY.name} and is protected under the Copyright Act, 1957 and applicable intellectual property laws. Unauthorised reproduction, distribution, or commercial use of any content is strictly prohibited.`,
      },
      {
        heading: '4. Construction Agreements',
        body: `All construction projects are governed exclusively by the approved written construction agreement signed between ${COMPANY.name} and the customer. The agreement will specify the scope of work, material specifications, project timeline, payment schedule, warranty terms, delay compensation conditions, and dispute resolution mechanism. In the event of any conflict between website content and the signed agreement, the signed agreement shall prevail.`,
      },
      {
        heading: '5. Limitation of Liability',
        body: `To the maximum extent permitted by applicable law, ${COMPANY.name} shall not be liable for any indirect, incidental, consequential, or punitive damages arising from: (a) reliance on website content without a signed agreement; (b) delays caused by force majeure events including natural disasters, government orders, labour disputes, or material shortages; (c) third-party actions; or (d) circumstances beyond our reasonable control. Our total liability in any matter shall not exceed the amounts paid by you under the applicable agreement.`,
      },
      {
        heading: '6. Force Majeure',
        body: `${COMPANY.name} shall not be held liable for delays or non-performance caused by circumstances beyond its reasonable control, including but not limited to acts of God, floods, earthquakes, epidemics, government-imposed restrictions, war, civil unrest, or supply chain disruptions. In such events, we will notify you promptly and work in good faith to resume performance as soon as reasonably practicable.`,
      },
      {
        heading: '7. Governing Law & Jurisdiction',
        body: `These Terms and Conditions are governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with these terms shall be subject to the exclusive jurisdiction of the courts of the state in which ${COMPANY.name} is registered, unless otherwise agreed in the applicable construction or franchise agreement.`,
      },
      {
        heading: '8. Consumer Rights',
        body: `Nothing in these Terms and Conditions limits or excludes any rights you may have under the Consumer Protection Act, 2019, the Real Estate (Regulation and Development) Act, 2016 (RERA), or any other applicable consumer protection legislation. You retain all statutory rights available to you under Indian law.`,
      },
      {
        heading: '9. Amendments',
        body: `We reserve the right to modify these Terms and Conditions at any time. Changes will be effective upon posting to this website. Your continued use of the website after any changes constitutes acceptance of the revised terms.`,
      },
    ],
  },

  franchise: {
    title: 'Franchise Policy',
    label: 'FRANCHISE TERMS',
    summary: `Framework governing the ${COMPANY.franchiseFee} franchise fee, ${COMPANY.franchiseMinSpace} office requirement, and ${COMPANY.franchiseTerritoryCommission}% / ${COMPANY.franchiseIndependentCommission}% commission eligibility for ${COMPANY.name} franchise partners.`,
    lastUpdated: 'July 2025',
    sections: [
      {
        heading: '1. Franchise Agreement',
        body: `All franchise partnerships are governed exclusively by the approved Franchise Agreement executed between ${COMPANY.name} and the franchise partner. The terms outlined on this website and in this policy are indicative and subject to the final signed agreement. No franchise rights are granted until the agreement is duly executed and the franchise fee is received.`,
      },
      {
        heading: '2. Franchise Fee',
        body: `The stated franchise fee is ${COMPANY.franchiseFee} (Rupees Two Lakhs Only), payable as specified in the Franchise Agreement. This fee covers the right to operate under the ${COMPANY.name} brand within the designated territory, subject to the terms of the agreement. The franchise fee is non-refundable except as expressly provided in the Franchise Agreement.`,
      },
      {
        heading: '3. Office Space Requirement',
        body: `Franchise partners are required to establish and maintain a minimum office space of ${COMPANY.franchiseMinSpace} in a commercially accessible location within the designated territory. The office must be operational and presentable to customers and must comply with applicable local municipal and commercial regulations, including fire safety and building use permissions.`,
      },
      {
        heading: '4. Commission Structure',
        body: `Eligible franchise partners are entitled to: (a) ${COMPANY.franchiseTerritoryCommission}% commission on eligible business generated within the designated territory through company-led promotions and marketing; and (b) ${COMPANY.franchiseIndependentCommission}% commission on eligible business independently generated by the franchise partner. Commission eligibility, calculation methodology, and payment timelines are governed by the Franchise Agreement. Commissions are subject to applicable tax deductions as per Indian tax law.`,
      },
      {
        heading: '5. Marketing & Builder Allocation',
        body: `${COMPANY.name} is responsible for business promotions, digital marketing, and brand-level advertising. The company retains the right to allocate registered builders to projects within the franchise territory in accordance with its internal allocation process. Franchise partners shall not independently engage or contract builders outside the company's approved builder network.`,
      },
      {
        heading: '6. Compliance Obligations',
        body: `Franchise partners must: (a) comply with all applicable laws including the Indian Contract Act, 1872, GST regulations, and local business licensing requirements; (b) maintain the brand standards prescribed by ${COMPANY.name}; (c) not engage in any activity that may damage the reputation of the brand; and (d) maintain accurate records of all business transactions within the territory.`,
      },
      {
        heading: '7. Risk Acknowledgement',
        body: `Franchise partners acknowledge that construction and real estate businesses are subject to market fluctuations, regulatory changes, and economic conditions beyond the control of ${COMPANY.name}. Projected earnings and business volumes are indicative only and are not guaranteed. Partners are advised to conduct independent due diligence before entering into the Franchise Agreement.`,
      },
      {
        heading: '8. Termination',
        body: `Either party may terminate the Franchise Agreement in accordance with the termination provisions specified therein. Upon termination, the franchise partner must immediately cease use of the ${COMPANY.name} brand, trademarks, and proprietary materials. Post-termination obligations, including non-compete and confidentiality clauses, shall survive termination as specified in the agreement.`,
      },
      {
        heading: '9. Dispute Resolution',
        body: `Any disputes arising out of the franchise relationship shall first be attempted to be resolved through good-faith negotiation. If unresolved within 30 days, disputes shall be referred to arbitration in accordance with the Arbitration and Conciliation Act, 1996, with the seat of arbitration at the company's registered location.`,
      },
    ],
  },

  builder: {
    title: 'Builder Partnership Policy',
    label: 'BUILDER TERMS',
    summary: `Guidelines for builder registration, quotation participation, quality inspections, material standards, and the ${COMPANY.builderSecurityDeposit} refundable security deposit under the ${COMPANY.name} builder network.`,
    lastUpdated: 'July 2025',
    sections: [
      {
        heading: '1. Registration & Eligibility',
        body: `Builders seeking to join the ${COMPANY.name} network must submit a complete registration application including company profile, years of experience, operating areas, team details, and supporting documentation. Registration is subject to verification and approval by ${COMPANY.name} at its sole discretion. Approval does not guarantee project allocation.`,
      },
      {
        heading: '2. Security Deposit',
        body: `Upon approval of registration, builders are required to pay a refundable security deposit of ${COMPANY.builderSecurityDeposit} (Rupees One Lakh Only). This deposit is held as security for the faithful performance of contractual obligations. The deposit is refundable upon satisfactory completion of all contractual obligations and subject to deductions for any damages, penalties, or outstanding dues as specified in the Builder Agreement.`,
      },
      {
        heading: '3. Project Allocation & Quotation',
        body: `${COMPANY.name} will share relevant project details with registered builders operating in the customer's area and invite them to submit competitive quotations. Project allocation is at the sole discretion of ${COMPANY.name} based on factors including quotation competitiveness, builder track record, capacity, and customer preferences. Builders have no right to claim any specific project.`,
      },
      {
        heading: '4. Construction Standards',
        body: `All construction must be executed strictly in accordance with: (a) the approved architectural and structural drawings; (b) company-prescribed material specifications, including approved cement and steel brands; (c) applicable National Building Code (NBC) standards; (d) Bureau of Indian Standards (BIS) specifications; and (e) local municipal building regulations and bye-laws. Deviation from approved specifications without written consent is a material breach of the Builder Agreement.`,
      },
      {
        heading: '5. Quality Inspections',
        body: `${COMPANY.name} reserves the right to conduct quality inspections at any stage of construction. Builders must provide unobstructed access to the site for inspection purposes. Any deficiencies identified during inspections must be rectified within the timeframe specified by ${COMPANY.name}. Repeated or serious quality failures may result in suspension or termination from the builder network.`,
      },
      {
        heading: '6. Delay Liability',
        body: `Builders are responsible for completing construction within the timeline specified in the approved project agreement. In the event of delays attributable to the builder's actions or inactions, the builder shall be liable for the delay compensation payable to the customer (${COMPANY.delayCompensationMonthly} per month) as specified in the applicable agreement, subject to the terms and conditions therein. Delays caused by force majeure, customer-initiated changes, or regulatory approvals are excluded.`,
      },
      {
        heading: '7. Compliance with Law',
        body: `Builders must comply with all applicable laws including: (a) the Building and Other Construction Workers (Regulation of Employment and Conditions of Service) Act, 1996; (b) the Employees' Provident Funds and Miscellaneous Provisions Act, 1952; (c) applicable GST regulations; (d) local labour laws; and (e) environmental regulations. ${COMPANY.name} shall not be liable for any non-compliance by the builder.`,
      },
      {
        heading: '8. Confidentiality',
        body: `Builders must maintain strict confidentiality regarding customer information, project details, pricing, and proprietary processes of ${COMPANY.name}. Disclosure of confidential information to third parties without written consent is a material breach of the Builder Agreement and may result in legal action.`,
      },
      {
        heading: '9. Termination & Deposit Forfeiture',
        body: `${COMPANY.name} reserves the right to terminate a builder's registration for material breach of the Builder Agreement, quality failures, legal non-compliance, or conduct detrimental to the company's reputation. In the event of termination for cause, the security deposit may be forfeited in whole or in part as specified in the agreement.`,
      },
    ],
  },

  warranty: {
    title: 'Structural Warranty Policy',
    label: '10-YEAR STRUCTURAL WARRANTY',
    summary: `Overview of the ${COMPANY.warrantyYears}-year structural warranty commitment, subject to the approved warranty agreement, commencement date, and exclusions.`,
    lastUpdated: 'July 2025',
    sections: [
      {
        heading: '1. Warranty Commitment',
        body: `${COMPANY.name} offers a ${COMPANY.warrantyYears}-year structural warranty on eligible construction projects, reflecting our commitment to construction quality and long-term durability. This warranty is a contractual commitment and is governed exclusively by the approved Warranty Agreement executed at the time of project handover.`,
      },
      {
        heading: '2. Commencement & Duration',
        body: `The ${COMPANY.warrantyYears}-year structural warranty period commences from the date of project handover as documented in the handover certificate. The warranty covers structural defects arising from deficiencies in materials or workmanship that affect the structural integrity of the building.`,
      },
      {
        heading: '3. What Is Covered',
        body: `The structural warranty covers: (a) foundation failures; (b) structural cracks in load-bearing walls, columns, beams, and slabs; (c) roof structural failures; and (d) other structural defects that compromise the safety or habitability of the building, as determined by a qualified structural engineer appointed by ${COMPANY.name}.`,
      },
      {
        heading: '4. Exclusions',
        body: `This warranty does NOT cover: (a) damage caused by the customer's modifications, additions, or alterations to the structure without written approval; (b) damage caused by natural disasters, floods, earthquakes, or other force majeure events; (c) normal wear and tear, settlement cracks, or cosmetic defects; (d) damage caused by improper use, neglect, or lack of maintenance; (e) electrical, plumbing, or finishing defects (covered separately if applicable); (f) damage caused by third-party contractors engaged by the customer; or (g) projects where payment obligations have not been fully discharged.`,
      },
      {
        heading: '5. Claim Procedure',
        body: `To make a warranty claim, the customer must: (a) notify ${COMPANY.name} in writing at ${COMPANY.email} within a reasonable time of discovering the defect; (b) provide photographs and a description of the defect; and (c) allow ${COMPANY.name} and its appointed engineers access to the site for inspection. ${COMPANY.name} will assess the claim and respond within 30 days of receiving a complete claim submission.`,
      },
      {
        heading: '6. Remedy',
        body: `Upon acceptance of a valid warranty claim, ${COMPANY.name} will, at its discretion, repair or rectify the structural defect using approved materials and workmanship. The warranty does not entitle the customer to monetary compensation in lieu of repair unless expressly agreed in writing.`,
      },
      {
        heading: '7. Risk Acknowledgement',
        body: `Customers acknowledge that structural performance is also dependent on proper use and maintenance of the property. ${COMPANY.name} strongly recommends periodic professional inspections of the property and prompt reporting of any observed structural concerns. Early reporting significantly improves the likelihood of successful remediation.`,
      },
      {
        heading: '8. Legal Rights',
        body: `This warranty is in addition to, and does not limit, any statutory rights available to you under the Consumer Protection Act, 2019 or any other applicable law. In the event of a dispute regarding a warranty claim, the matter shall be resolved in accordance with the dispute resolution mechanism specified in the Warranty Agreement.`,
      },
    ],
  },

  delay: {
    title: 'Delay Compensation Policy',
    label: '₹20,000 MONTHLY RENT COMPENSATION',
    summary: `Conditions governing the ${COMPANY.delayCompensationMonthly} monthly rent compensation for qualifying construction delays beyond the agreed completion date.`,
    lastUpdated: 'July 2025',
    sections: [
      {
        heading: '1. Compensation Commitment',
        body: `${COMPANY.name} is committed to timely project delivery. In recognition of the inconvenience caused by construction delays, eligible customers may receive a monthly rent compensation of ${COMPANY.delayCompensationMonthly} (Rupees Twenty Thousand Only) for qualifying delays beyond the agreed project completion date, as specified in the approved construction agreement.`,
      },
      {
        heading: '2. Eligibility Conditions',
        body: `To be eligible for delay compensation, all of the following conditions must be met: (a) the construction agreement must expressly include the delay compensation clause; (b) the delay must be solely attributable to ${COMPANY.name} or its registered builder, and not to the customer, third parties, or force majeure events; (c) all customer payment obligations under the agreement must be current and fully discharged; (d) the customer must not have requested changes to the scope of work that contributed to the delay; and (e) the customer must submit a written delay compensation claim as specified in the agreement.`,
      },
      {
        heading: '3. Excluded Delays',
        body: `Delay compensation shall NOT apply to delays caused by: (a) force majeure events including natural disasters, floods, earthquakes, epidemics, or government-imposed restrictions; (b) customer-initiated changes, additions, or modifications to the approved scope of work; (c) delays in obtaining statutory approvals, permits, or clearances from government authorities; (d) customer's failure to make timely payments as per the payment schedule; (e) delays caused by the customer's failure to provide site access; or (f) any other circumstances beyond the reasonable control of ${COMPANY.name}.`,
      },
      {
        heading: '4. Compensation Period & Cap',
        body: `Delay compensation is payable from the first day of the month following the agreed completion date (subject to a grace period as specified in the agreement) until the date of actual project handover or the maximum compensation period specified in the agreement, whichever is earlier. The total compensation payable shall not exceed the cap specified in the construction agreement.`,
      },
      {
        heading: '5. Claim Procedure',
        body: `Customers must submit a written delay compensation claim to ${COMPANY.email} within 30 days of the agreed completion date. The claim must include the agreement reference, agreed completion date, and details of the delay. ${COMPANY.name} will review the claim and respond within 21 days. Compensation, if approved, will be processed within 30 days of claim approval.`,
      },
      {
        heading: '6. Set-Off',
        body: `${COMPANY.name} reserves the right to set off any approved delay compensation against any outstanding amounts owed by the customer under the construction agreement.`,
      },
      {
        heading: '7. Risk Acknowledgement',
        body: `Customers are advised that construction timelines are subject to various factors including weather conditions, material availability, labour availability, and regulatory approvals. While ${COMPANY.name} makes every effort to deliver projects on time, customers are encouraged to plan for reasonable contingencies. The delay compensation policy is designed to provide a fair remedy for qualifying delays and reflects our accountability to our customers.`,
      },
      {
        heading: '8. Consumer Protection',
        body: `This policy is in addition to any rights available to customers under the Consumer Protection Act, 2019 and the Real Estate (Regulation and Development) Act, 2016 (RERA), where applicable. Nothing in this policy limits your statutory rights.`,
      },
    ],
  },

  refund: {
    title: 'Refund Policy',
    label: 'DEPOSITS & REFUNDS',
    summary: `Terms governing the ${COMPANY.builderSecurityDeposit} refundable builder security deposit and applicable refund conditions upon completion of contractual obligations.`,
    lastUpdated: 'July 2025',
    sections: [
      {
        heading: '1. Builder Security Deposit',
        body: `Registered builders are required to pay a security deposit of ${COMPANY.builderSecurityDeposit} (Rupees One Lakh Only) upon approval of their registration. This deposit is held by ${COMPANY.name} as security for the faithful performance of the builder's obligations under the Builder Agreement.`,
      },
      {
        heading: '2. Refund Eligibility',
        body: `The security deposit is refundable upon: (a) satisfactory completion of all contractual obligations under the Builder Agreement; (b) settlement of all outstanding dues, penalties, or claims by ${COMPANY.name} against the builder; (c) return of all company-issued materials, documents, and proprietary information; and (d) submission of a written refund request by the builder.`,
      },
      {
        heading: '3. Deductions',
        body: `${COMPANY.name} reserves the right to deduct from the security deposit: (a) any amounts owed by the builder for quality rectification costs; (b) delay compensation paid to customers attributable to the builder's delays; (c) penalties for breach of the Builder Agreement; (d) costs incurred by ${COMPANY.name} to complete or rectify work abandoned or poorly executed by the builder; and (e) any other amounts owed by the builder as specified in the agreement.`,
      },
      {
        heading: '4. Refund Timeline',
        body: `Upon receipt of a complete refund request and verification of eligibility, ${COMPANY.name} will process the refund within 45 working days. The refund will be made to the bank account from which the deposit was originally received, subject to verification. ${COMPANY.name} will provide a written statement of any deductions made from the deposit.`,
      },
      {
        heading: '5. Franchise Fee — Non-Refundable',
        body: `The franchise fee of ${COMPANY.franchiseFee} is non-refundable once the Franchise Agreement is executed, except as expressly provided in the Franchise Agreement. Prospective franchise partners are strongly advised to review the Franchise Agreement carefully and seek independent legal advice before making payment.`,
      },
      {
        heading: '6. Customer Advance Payments',
        body: `Refund terms for customer advance payments and construction deposits are governed exclusively by the applicable construction agreement. Customers are advised to review the payment and refund terms in their construction agreement carefully before making any payments. In the event of project cancellation, refund eligibility and amounts will be determined in accordance with the construction agreement.`,
      },
      {
        heading: '7. Dispute Resolution',
        body: `Any dispute regarding refund eligibility or deduction amounts shall first be attempted to be resolved through written communication. If unresolved within 30 days, the dispute shall be referred to arbitration in accordance with the Arbitration and Conciliation Act, 1996. Customers also retain the right to approach the Consumer Disputes Redressal Commission under the Consumer Protection Act, 2019.`,
      },
      {
        heading: '8. Applicable Law',
        body: `This Refund Policy is governed by the laws of India. All refund transactions are subject to applicable tax laws and banking regulations. ${COMPANY.name} will issue appropriate receipts and documentation for all refund transactions.`,
      },
    ],
  },
};

/* ─── Risk Notice Banner ─────────────────────────────────────────────────── */

function RiskNotice() {
  return (
    <div className="bg-[#FFF8E7] border-l-4 border-[#C9A66B] px-6 py-5 mb-8">
      <p className="text-sm text-[#252A28]/80 leading-relaxed">
        <span className="font-semibold text-[#252A28]">Important Notice: </span>
        All commitments, warranties, compensations, commissions, and refund terms stated on this
        website are indicative and are strictly governed by the respective approved written agreement
        executed between {COMPANY.name} and the customer, franchise partner, or registered builder.
        We strongly recommend reading this policy in full and seeking independent legal advice before
        entering into any agreement. If you have any concerns, please contact us at{' '}
        <a href={`mailto:${COMPANY.email}`} className="text-[#C9A66B] underline underline-offset-2">
          {COMPANY.email}
        </a>{' '}
        before proceeding.
      </p>
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */

export default function PolicyPage({ type }) {
  const policy = POLICIES[type] || POLICIES.terms;

  return (
    <>
      <Helmet>
        <title>{policy.title} | {COMPANY.name}</title>
        <meta name="description" content={policy.summary} />
      </Helmet>

      <PageHero label={policy.label} title={policy.title} description={policy.summary} />

      <section className="py-16 bg-[#F7F7F9]">
        <div className="max-w-4xl mx-auto px-6">
          <RiskNotice />

          <div className="bg-white border border-[#DDD8CE] p-8 md:p-12 space-y-8">
            <p className="text-xs text-[#252A28]/50 uppercase tracking-widest">
              Last Updated: {policy.lastUpdated}
            </p>

            {policy.sections.map((section) => (
              <div key={section.heading} className="space-y-2">
                <h2 className="text-sm font-semibold text-[#252A28] uppercase tracking-wide">
                  {section.heading}
                </h2>
                <p className="text-sm md:text-base text-[#252A28]/80 leading-relaxed">
                  {section.body}
                </p>
              </div>
            ))}

            <div className="pt-6 border-t border-[#DDD8CE] space-y-1">
              <p className="text-xs text-[#252A28]/50">
                This policy is subject to the final company-approved documentation and applicable
                Indian law. For queries, contact{' '}
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-[#C9A66B] underline underline-offset-2"
                >
                  {COMPANY.email}
                </a>
                .
              </p>
              <p className="text-xs text-[#252A28]/50">
                © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
