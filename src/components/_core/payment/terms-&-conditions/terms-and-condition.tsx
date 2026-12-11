import { Clause, Copy, Part } from "./section";

const DEFINITIONS = [
  "“Services” means all services, programmes, projects, virtual internships, consulting simulations, mentorship opportunities, digital platforms, and related offerings provided by AMDARI.",
  "“Consultant” means any individual enrolled in or accepted into AMDARI's project-based virtual internship, consulting simulation, or professional development programmes.",
  "“User” means any individual or legal entity accessing or using AMDARI's Services or Platforms, including Consultants where applicable.",
  "“Platforms” means AMDARI's websites, portals, applications, learning environments, and communication systems used to facilitate or deliver its Services.",
  "“Agreement” means these Terms and Conditions, together with any applicable enrollment agreement, policies expressly incorporated by reference, and amendments made in accordance with these Terms and applicable law.",
  "“Auto-Debit” means the automatic, recurring collection of installment payments from a Consultant's authorised payment method, as described in AMDARI's Auto-Debit Policy, which forms part of this Agreement.",
];

export function TermsAndCondition() {
  return (
    <div className="space-y-3">
      <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
        Terms and Conditions
      </h2>

      <div className="space-y-3">
        <h3 className="text-base font-bold text-[#092A31]">DEFINITIONS</h3>
        <Copy>For the purpose of these Terms:</Copy>
        {DEFINITIONS.map((definition) => (
          <Copy key={definition}>{definition}</Copy>
        ))}
      </div>

      <Part>2.0 PART A – GENERAL TERMS OF SERVICE</Part>

      <Clause>2.1. Acceptance of Terms</Clause>
      <Copy>
        By using Amdari services, you confirm that you have read, understood,
        and agree to be bound by this Agreement. If you are using the services
        on behalf of a company or organization, you represent that you are
        authorized to bind such entities to these Terms.
      </Copy>

      <Clause>2.2. User Obligations</Clause>
      <Copy>
        You agree to use Amdari services only for lawful purposes and in
        compliance with applicable laws of Nigeria, the United Kingdom, or
        Canada, as may apply. You shall not misuse Amdari platforms or engage
        in activities that may disrupt, damage, or impair service delivery.
      </Copy>

      <Clause>2.3. Intellectual Property</Clause>
      <Copy>
        All content, trademarks, logos, and materials made available through
        Amdari are the property of Amdari or its licensors. You may not
        reproduce, modify, distribute, or exploit Amdari's intellectual
        property without prior written consent.
      </Copy>

      <Clause>2.4. Fees and Payments</Clause>
      <Copy>
        Certain services may be subject to fees. By subscribing or enrolling,
        you agree to pay the applicable fees in the manner prescribed. Payments
        once made are subject to Amdari's refund and deferment policies where
        applicable.
      </Copy>
      <Copy>
        All programme fees are exclusive of taxes. Consultants are solely
        responsible for bank or transaction charges associated with payments,
        including any charges arising from a failed or declined Auto-Debit
        payment. Where programme fees are paid by installments, each
        installment is collected by Auto-Debit through Amdari's payment
        processor, Stripe, in accordance with the Auto-Debit Policy.
      </Copy>

      <Clause>2.6. Amendments</Clause>
      <Copy>
        Amdari reserves the right to modify these Terms at any time. Updates
        will be communicated through Amdari's official platforms or email.
        Continued use of services constitutes acceptance of the revised Terms.
        Where an amendment changes the amount or date of any Auto-Debit
        payment, Amdari will give at least fourteen (14) days' written notice,
        as set out in the Auto-Debit Policy.
      </Copy>

      <Clause>2.7. Disclaimer</Clause>
      <Copy>
        To the maximum extent permitted by law, the services and all included
        content are provided on an “as is” basis without warranty of any kind,
        whether express or implied. Amdari specifically disclaim any and all
        warranties and conditions of merchantability, fitness for a particular
        purpose, and non-infringement, and any warranties arising out of course
        of dealing or usage of trade. Amdari further disclaim any and all
        liability related to your access or use of the services or any related
        content you acknowledge and agree that any access to or use of the
        services or such content is at your own risk.
      </Copy>

      <Clause>2.8. Confidentiality and Data Protection</Clause>
      <Copy>
        All user information is confidential and processed in accordance with
        our Privacy Policy. Amdari complies with applicable data protection
        laws, including the General Data Protection Regulation UK, and Nigeria
        Data Protection Act (NDPA) 2023, and the Personal Information
        Protection and Electronic Documents Act (“PIPEDA”). Consultants are
        responsible for safeguarding their login credentials and personal
        devices. Payment card and account details are collected and processed
        by Amdari's payment processor, Stripe, and are not stored by Amdari.
      </Copy>

      <Part>3.0 PART B – PROGRAMME TERMS</Part>

      <Clause>3.1 Enrollment & Participation</Clause>
      <Copy>
        Participation in AMDARI's project-based virtual internship, consulting
        simulations or professional development programmes is intended to
        provide practical learning and professional experience. The designation
        “Consultant” does not, by itself, establish an employment, independent
        contractor, agency, or other paid professional relationship with
        AMDARI or its partners.
      </Copy>
      <Copy>
        Enrollment does not guarantee employment, remuneration, professional
        certification, or job placement unless expressly provided for in a
        separate written agreement. Nothing in this provision shall exclude
        any employment or other statutory rights arising under applicable law.
      </Copy>
      <ol className="list-[upper-alpha] space-y-2 pl-5 text-[15px] leading-7">
        <li>
          Enrollment is subject to Amdari's confirmation and the Consultant's
          acceptance of these Terms including the Auto-Debit Policy.
        </li>
        <li>
          Consultants must actively engage in projects, assignments, and
          mentorship as scheduled.
        </li>
        <li>Installment Payments, Auto-Debit & Access Restriction</li>
        <li>All installment agreements must be honoured by Consultants.</li>
        <li>
          Installment payments are collected by Auto-Debit in accordance with
          Amdari's Auto-Debit Policy. By enrolling on an installment plan, the
          Consultant authorises Auto-Debit of each installment, starting thirty
          (30) days after the initial payment and every thirty (30) days
          thereafter until the programme fee is paid in full.
        </li>
        <li>
          Failure to make payment on or before the agreed date, including where
          an Auto-Debit payment fails, may result in restricted access or
          removal from the programme.
        </li>
        <li>
          A seven (7) day grace period is provided. Beyond this, Consultants
          will be removed without refund.
        </li>
      </ol>

      <Clause>3.2 Attendance & Conduct</Clause>
      <Copy>
        Repeated unexcused absences or failure to meet project deliverables may
        result in removal without refund. Consultants must conduct themselves
        professionally and respectfully at all times. Disruptive or
        disrespectful behaviour may result in removal following a warning.
      </Copy>

      <Clause>3.4 Refund Policy</Clause>
      <ol className="list-decimal space-y-3 pl-5 text-[15px] leading-7">
        <li>
          All Consultant-initiated cancellations are subject to a 10%
          non-refundable administrative fee, except where otherwise required by
          applicable law.
        </li>
        <li>
          Refund eligibility shall be determined by the date Amdari receives
          the Consultant's written cancellation request, relative to the
          original programme commencement date, as follows:
          <ul className="mt-2 space-y-1 font-semibold text-[#092A31]">
            <li>More than 7 days before commencement: 90% refund.</li>
            <li>1–7 days before commencement: 75% refund.</li>
            <li>Within 7 days after commencement: 50% refund.</li>
            <li>
              More than 7 days after commencement or no-shows: No standard
              refund.
            </li>
          </ul>
        </li>
        <li>
          The refund percentages stated above are final and inclusive of
          applicable administrative deductions. No additional 10% fee shall be
          deducted.
        </li>
        <li>
          Consultants who voluntarily defer or reschedule their enrollment
          shall not receive a new refund eligibility period. Refund requests
          following deferment shall be assessed against the original programme
          commencement date, subject to applicable law.
        </li>
        <li>
          Refunds shall not ordinarily be granted for non-attendance, voluntary
          withdrawal after the cancellation period, dissatisfaction with
          personal career outcomes, or failure to complete programme
          requirements. Complaints involving material failure by Amdari to
          deliver contracted services shall be reviewed separately.
        </li>
        <li>
          Where Amdari cancels a programme, Consultants shall receive a full
          refund for services not delivered, subject to applicable law.
        </li>
        <li>
          All refund requests must be submitted in writing to finance@amdari.io.
          Approved refunds shall ordinarily be processed within 7–10 business
          days following approval.
        </li>
        <li>
          All refunds are subject to Amdari's detailed Refund and Cancellation
          Policy and applicable consumer protection laws.
        </li>
        <li>
          Where a refund or cancellation is approved, Amdari will cancel any
          remaining Auto-Debit payments from the date of approval. Where fees
          are paid by installments, refunds are calculated on payments actually
          received, in accordance with the Refund Policy and the Auto-Debit
          Policy.
        </li>
        <li>
          Consultants should submit a refund request before raising a dispute
          with their bank or card issuer. Chargebacks for payments made in
          accordance with the Auto-Debit Policy are handled under that policy.
        </li>
      </ol>
      <Copy>
        For complete eligibility criteria, supporting documentation, approval
        procedures and applicable fees, please refer here for AMDARI's FULL
        REFUND POLICY.
      </Copy>

      <Clause>3.5 Deferment Policy</Clause>
      <ol className="list-decimal space-y-3 pl-5 text-[15px] leading-7">
        <li>
          Consultants may request to defer their enrollment for valid medical,
          personal or employment-related reasons, subject to AMDARI's approval
          and cohort availability.
        </li>
        <li>
          Deferment requests must be submitted before programme commencement or
          within fourteen (14) calendar days after commencement. Requests
          submitted after this period shall be treated as exceptional requests.
        </li>
        <li>
          Consultants may be granted one (1) standard deferment, not exceeding
          three (3) months from the original programme commencement date.
        </li>
        <li>
          Additional deferments, late requests or deferments exceeding three (3)
          months but not exceeding five (5) months may be considered
          exceptionally and, where approved, shall attract a re-enrollment fee
          equivalent to 30% of the prevailing programme fee, subject to
          applicable law.
        </li>
        <li>
          Requests to resume participation after five (5) months shall
          ordinarily be treated as new enrollments, subject to current programme
          fees and requirements.
        </li>
        <li>
          Approved deferments do not automatically suspend outstanding payment
          obligations, guarantee placement in a particular cohort or restart the
          original refund eligibility period. Auto-Debit continues on the
          existing schedule unless Amdari confirms in writing that it has been
          paused, rescheduled or adjusted.
        </li>
        <li>
          All deferment requests must be submitted in accordance with AMDARI's
          full Deferment Policy. Mandatory statutory rights remain unaffected.
        </li>
      </ol>
      <Copy>
        For complete eligibility criteria, supporting documentation, approval
        procedures and applicable fees, please refer here for AMDARI's FULL
        DEFERMENT POLICY.
      </Copy>

      <Clause>3.6 Auto-Debit Policy</Clause>
      <Copy>
        Where programme fees are paid by installments, each installment is
        collected by Auto-Debit. By enrolling on an installment plan, the
        Consultant authorises Amdari, through its payment processor, to debit
        the Consultant's payment method for each installment, starting thirty
        (30) days after the initial payment and every thirty (30) days
        thereafter until the programme fee is paid in full.
      </Copy>
      <Copy>
        Amdari will send a reminder before each debit. If a debit fails, the
        seven (7) day grace period in Section 3.1 applies. Auto-Debit stops once
        a refund is approved or a cancellation is accepted, and does not pause
        during a deferment or programme switch unless Amdari confirms otherwise
        in writing. Mandatory statutory rights remain unaffected.
      </Copy>
      <Copy>
        For complete details on consent, payment dates, failed payments,
        changing or withdrawing payment details and disputed charges, please
        refer here for AMDARI's FULL AUTO-DEBIT POLICY.
      </Copy>

      <Clause>3.7 References</Clause>
      <Copy>
        Amdari will only provide references to Consultants who have completed at
        least one (1) month of their programme.
      </Copy>

      <Part>4.0 DISPUTE RESOLUTION & GOVERNING LAW</Part>

      <Clause>4.1 Mediation</Clause>
      <Copy>
        Any dispute arising under these Terms shall first be resolved through
        good faith negotiation between the parties. If unresolved within 30
        days, the matter shall proceed to mediation in the relevant
        jurisdiction.
      </Copy>

      <Clause>4.2 Jurisdiction-Specific Rules</Clause>
      <Copy>
        For Consultants or Users resident in Nigeria, disputes shall be subject
        to Nigerian law, with mediation conducted in Lagos, Nigeria. For
        Consultants or Users resident in the United Kingdom, disputes shall be
        subject to the laws of England and Wales, with mediation conducted in
        London, United Kingdom. For Consultants or Users resident in Canada,
        disputes shall be subject to the laws of Alberta, Canada, with mediation
        conducted in Alberta, Canada. If mediation fails, parties may proceed
        to litigation in the competent courts of the relevant jurisdiction.
      </Copy>

      <Part>5.0. MISCELLANEOUS</Part>
      <ol className="list-decimal space-y-3 pl-5 text-[15px] leading-7">
        <li>
          <span className="font-semibold text-[#092A31]">Severability –</span>{" "}
          If any provision of these Terms is found invalid, the remaining
          provisions shall remain enforceable.
        </li>
        <li>
          <span className="font-semibold text-[#092A31]">Waiver –</span> Failure
          by Amdari to enforce any provision shall not constitute a waiver of
          its rights.
        </li>
        <li>
          <span className="font-semibold text-[#092A31]">Notices –</span> All
          notices shall be sent to the email addresses provided by the parties.
          Amdari notices will be valid if sent from its official domain.
        </li>
        <li>
          <span className="font-semibold text-[#092A31]">Entire Agreement –</span>{" "}
          These Terms constitute the entire agreement between Amdari and the
          User/Consultant and supersede all prior understandings.
        </li>
      </ol>

      <Part>6.0. FORCE MAJEURE</Part>
      <Copy>
        Amdari shall not be in breach of its obligations under this Agreement or
        be responsible for any delay in carrying out its obligations if
        performance is prevented or delayed wholly or in part as a consequence
        of Force Majeure.
      </Copy>
      <Copy>
        Force Majeure means any circumstance beyond the reasonable control of
        Amdari including but not limited to acts of war, state or national
        emergency, strike, rebellion, insurrection, government sanctions,
        actions of regulatory or supervisory authorities, accident, power
        failure, internet and communication link failure, fire, earthquake,
        flood, storm, tornadoes, hurricane, epidemic or pandemic, collapse of
        buildings, fire, explosion, events of Force Majeure declared by
        Amdari's partners or service providers involved in the performance of
        Amdari's obligations in this Agreement or any other act of God or any
        technical failure caused by devices, matters or materials.
      </Copy>

      <Part>7.0 QUERIES AND COMPLAINTS</Part>
      <Copy>
        Questions, complaints, or requests relating to these Terms should be
        addressed to: participantsupport@amdari.io or finance@amdari.io. Where
        complaints are not satisfactorily addressed, Consultants may escalate to
        the relevant regulatory authority.
      </Copy>

      <Part>8.0 CONCLUSION</Part>
      <Copy>
        This policy has been created to provide Consultants with a fair
        opportunity to defer their enrollment or request a refund if unforeseen
        circumstances arise. Each request will be reviewed on a case-by-case
        basis, and Amdari will make a decision based on the information
        provided. This Agreement is subject to change at any time. Users and
        Consultants will be notified in writing of any changes.
      </Copy>
      <Copy>
        For questions or concerns, please contact:
        <br />
        finance@amdari.io
      </Copy>
    </div>
  );
}
