import { Clause, Copy, Part } from "./section";

const REFUND_SCHEDULE = [
  [
    "More than seven (7) calendar days before programme commencement",
    "90% of eligible fees paid",
  ],
  [
    "One (1) to seven (7) calendar days before programme commencement",
    "75% of eligible fees paid",
  ],
  [
    "From the programme commencement date through the seventh (7th) calendar day after commencement",
    "50% of eligible fees paid",
  ],
  [
    "More than seven (7) calendar days after programme commencement",
    "No standard refund",
  ],
  [
    "Failure to attend without formal cancellation (no-show)",
    "No standard refund",
  ],
] as const;

function Numbered({ items }: { items: string[] }) {
  return (
    <ol className="list-decimal space-y-2 pl-5 text-[15px] leading-7">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ol>
  );
}

export function RefundPolicy() {
  return (
    <div className="space-y-3">
      <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
        Refund Policy
      </h2>

      <Part>1.0 PURPOSE AND SCOPE</Part>
      <Numbered
        items={[
          "The purpose of this Refund Policy is to set out AMDARI's commitment to handling refund requests in a fair, transparent, and consistent manner across all jurisdictions in which we operate.",
          "This Policy applies to all Consultants who have made payments towards any AMDARI programme, internship, or related service, whether delivered in person or online.",
          "It also serves to clarify the rights and obligations of Consultants regarding refunds and to ensure compliance with relevant consumer protection laws applicable in Nigeria, Canada, and the United Kingdom.",
          "This Policy should be read together with AMDARI's Terms and Conditions, Deferment Policy, Auto-Debit Policy and other related administrative guidelines.",
        ]}
      />

      <Part>2.0 GENERAL PRINCIPLES</Part>
      <Numbered
        items={[
          "Refund requests shall only be processed in accordance with the timelines and conditions set out herein.",
          "All refunds are subject to verification, approval, and applicable administrative deductions which have been incorporated into the refund schedule.",
          "A non-refundable administrative fee of ten percent (10%) applies to standard Consultant-initiated cancellations, where permitted by applicable law. This fee is incorporated into the refund schedule and shall not be deducted separately.",
          "By participating in any AMDARI programme, you accept and agree to the terms of this Policy.",
        ]}
      />

      <Part>3.0 ELIGIBILITY FOR REFUNDS</Part>
      <Clause>3.1 General Eligibility</Clause>
      <Copy>
        Refund eligibility for Consultant-initiated cancellations shall be
        determined by the date AMDARI receives a valid refund request, measured
        against the original programme commencement date.
      </Copy>
      <Copy>
        All refund requests must be submitted through the Consultant's Dashboard
        on AMDARI's Management System, in accordance with Section 5 of this
        Policy.
      </Copy>
      <Copy>
        The date and time automatically recorded by AMDARI's Management System
        upon successful submission shall constitute the official submission
        timestamp for determining the applicable refund eligibility period.
      </Copy>
      <Copy>
        Where AMDARI expressly authorises an alternative submission method due
        to technical difficulties or other exceptional circumstances, the date
        and time the valid request is received through that authorised channel
        shall be recognised for refund eligibility purposes.
      </Copy>
      <Copy>
        All cancellation periods shall be calculated in accordance with Section
        3.2 of this Policy, subject to applicable statutory rights.
      </Copy>
      <Copy>
        Refunds shall be calculated on eligible programme fees actually paid,
        subject to applicable law and the provisions of this Policy.
      </Copy>

      <Clause>3.2 Refund Schedule</Clause>
      <Copy>
        The following refund schedule shall apply to voluntary cancellations:
      </Copy>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-[15px] leading-6">
          <thead>
            <tr className="bg-[#F3F6F7] text-[#092A31]">
              <th className="border border-[#D8E4E7] px-3 py-2 font-semibold">
                Cancellation Period
              </th>
              <th className="border border-[#D8E4E7] px-3 py-2 font-semibold">
                Refund Entitlement
              </th>
            </tr>
          </thead>
          <tbody>
            {REFUND_SCHEDULE.map(([period, entitlement]) => (
              <tr key={period}>
                <td className="border border-[#D8E4E7] px-3 py-2">{period}</td>
                <td className="border border-[#D8E4E7] px-3 py-2">
                  {entitlement}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Clause>Calculation of Cancellation Periods</Clause>
      <Copy>
        All cancellation periods shall be calculated using calendar days,
        including weekends and public holidays, relative to the original
        programme commencement date.
      </Copy>
      <Copy>
        For the purposes of determining refund eligibility, the official
        submission timestamp recorded on the Consultant's Dashboard, or the date
        and time of a valid alternative submission authorised by AMDARI, shall
        determine the applicable cancellation period.
      </Copy>
      <Copy>
        An approved deferment, programme switch or rescheduling arrangement
        shall not restart or extend the original refund eligibility period,
        except where required by applicable law or expressly agreed in writing
        by AMDARI.
      </Copy>

      <Clause>Administrative Fee</Clause>
      <Copy>
        The refund percentages specified above are inclusive of AMDARI's
        applicable ten percent (10%) administrative fee. No additional
        administrative deduction shall be applied to the calculated refund
        amount.
      </Copy>
      <Copy>
        Nothing in this refund schedule shall exclude or restrict any mandatory
        statutory cancellation or refund entitlement.
      </Copy>

      <Clause>3.3 Advance Payments and Installments</Clause>
      <Copy>
        Refund eligibility shall be determined by the applicable cancellation
        period, irrespective of how far in advance payment was made.
      </Copy>
      <Copy>
        Where programme fees are paid in installments, any approved refund shall
        be calculated based on eligible payments actually received by AMDARI,
        subject to lawful outstanding obligations or adjustments under the
        enrollment agreement. Installments are collected by Auto-Debit in
        accordance with AMDARI's Auto-Debit Policy. Where a refund is approved,
        or a cancellation is accepted and no refund is payable, AMDARI shall
        cancel any remaining Auto-Debit payments from the date of approval or
        acceptance. An Auto-Debit payment processed before that date shall be
        treated as a payment received when calculating the refund.
      </Copy>

      <Clause>3.4 Withdrawal After Programme Commencement</Clause>
      <Copy>
        Voluntary withdrawal, non-attendance, scheduling conflicts,
        dissatisfaction with personal career outcomes or failure to complete
        programme requirements shall not automatically entitle a Consultant to a
        refund.
      </Copy>
      <Copy>
        Where AMDARI materially fails to deliver contracted services, the
        Consultant's complaint shall be assessed separately and appropriate
        remedies provided in accordance with applicable law.
      </Copy>

      <Clause>3.5 Deferment and Rescheduling</Clause>
      <Copy>
        An approved deferment or rescheduling arrangement shall not restart or
        extend the original refund eligibility period.
      </Copy>
      <Copy>
        Refund eligibility following deferment shall continue to be assessed
        against the original programme commencement date, subject to any
        mandatory statutory rights or written agreement providing otherwise.
      </Copy>

      <Clause>3.6 Programme Cancellation or Material Changes by AMDARI</Clause>
      <Copy>
        Where AMDARI cancels a programme before commencement and does not
        deliver the contracted services, affected Consultants shall be entitled
        to a full refund of programme fees paid.
      </Copy>
      <Copy>
        Where AMDARI materially postpones, changes or discontinues a programme,
        affected Consultants shall be offered appropriate remedies, which may
        include an alternative cohort, service adjustment or refund, in
        accordance with applicable law.
      </Copy>

      <Clause>3.7 Exceptional Circumstances</Clause>
      <Copy>
        AMDARI may consider requests arising from verified medical emergencies,
        bereavement or other compelling circumstances on a case-by-case basis.
      </Copy>
      <Copy>
        Any discretionary refund or alternative arrangement shall be confirmed
        in writing. Nothing in this provision shall limit any statutory refund
        entitlement.
      </Copy>

      <Part>4.0 NON-REFUNDABLE CIRCUMSTANCES</Part>
      <Copy>
        Subject to applicable law and the exceptions provided under this Policy,
        standard voluntary cancellation refunds shall not ordinarily be granted
        in the following circumstances:
      </Copy>
      <Numbered
        items={[
          "A Consultant voluntarily withdraws after the applicable refund eligibility period has expired.",
          "A Consultant fails to attend scheduled sessions or participate in programme activities without submitting a valid cancellation request within the applicable refund period.",
          "A Consultant is removed from the programme for serious misconduct, repeated policy violations or persistent failure to comply with reasonable programme requirements, following the applicable disciplinary process.",
          "A Consultant voluntarily defers or reschedules participation and subsequently requests a refund outside the eligibility period calculated from the original programme commencement date.",
          "A Consultant expresses dissatisfaction solely because of personal career outcomes, scheduling preferences or failure to complete programme requirements.",
          "A Consultant is restricted or removed from the programme for failure to pay an installment on or before its due date, including where an Auto-Debit payment fails, after seven (7) day grace period.",
        ]}
      />
      <Copy>
        These restrictions shall not apply where AMDARI materially fails to
        deliver contracted services, where a statutory cancellation or refund
        right arises, or where AMDARI expressly approves an exception in
        writing. Complaints involving significant technical interruptions,
        platform failures or other service delivery deficiencies shall be
        reviewed on their merits and resolved in accordance with applicable law.
      </Copy>

      <Part>5.0 REFUND REQUEST PROCEDURE</Part>
      <Clause>5.1 Submission of Refund Requests</Clause>
      <Copy>
        All refund requests must be submitted through the Consultant's Dashboard
        on AMDARI's Management System, using the designated refund request
        function.
      </Copy>
      <Copy>
        Consultants are required to provide accurate information and any
        supporting documentation reasonably necessary to assess their requests.
      </Copy>
      <Copy>
        Refund requests submitted through unofficial channels shall not
        constitute formal applications unless expressly acknowledged or
        authorised by AMDARI, subject to applicable law.
      </Copy>

      <Clause>5.2 Acknowledgment and Review</Clause>
      <Copy>
        Upon successful submission, refund requests shall be recorded in
        AMDARI's Management System for review.
      </Copy>
      <Copy>
        AMDARI's Finance Department shall ordinarily acknowledge receipt within
        five (5) business days and communicate a decision within ten (10)
        business days following acknowledgment, provided all reasonably required
        information has been received.
      </Copy>

      <Clause>5.3 Refund Approval and Processing</Clause>
      <Copy>
        All refund requests shall be assessed in accordance with this Policy,
        AMDARI's Terms and Conditions and applicable legal requirements.
      </Copy>
      <Copy>
        Approved refunds shall ordinarily be initiated within seven (7) to ten
        (10) business days following approval, or sooner where required by
        applicable law.
      </Copy>
      <Copy>
        Refunds shall generally be processed through the original payment method
        unless otherwise agreed or required by applicable law.
      </Copy>

      <Clause>5.4 Communication and Tracking</Clause>
      <Copy>
        Consultants may track their refund request status through their
        Dashboard, where this functionality is available.
      </Copy>
      <Copy>
        AMDARI shall communicate refund decisions and relevant processing
        updates through the Management System or its official communication
        channels.
      </Copy>

      <Clause>5.5 Technical Difficulties</Clause>
      <Copy>
        Where a Consultant experiences technical difficulties accessing the
        Dashboard or submitting a refund request, the Consultant may contact
        finance@amdari.io for assistance.
      </Copy>
      <Copy>
        AMDARI may authorise an alternative submission method where necessary.
        Any such request shall be recorded in the Management System for
        administrative and audit purposes.
      </Copy>
      <Copy>
        The original date of a valid submission, including an authorised
        alternative submission, shall be used to determine refund eligibility,
        subject to applicable law.
      </Copy>

      <Clause>5.6 Payment Disputes and Charge backs</Clause>
      <Copy>
        Consultants are encouraged to submit a refund request via email to
        finance@amdari.io, before raising a dispute with their bank or card
        issuer.
      </Copy>
      <Copy>
        Where a chargeback is initiated for a payment made in accordance with
        AMDARI's Auto-Debit Policy, AMDARI may provide consent and payment
        records to its payment processor and the Consultant's bank, and the
        Auto-Debit Policy applies. Nothing in this section limits any mandatory
        statutory right.
      </Copy>

      <Part>6. DEFERMENT AND RE-ENROLLMENT</Part>
      <Copy>
        Consultants who defer their enrollment remain subject to the original
        programme commencement date for determining standard voluntary
        cancellation refund eligibility.
      </Copy>
      <Copy>
        An approved deferment does not automatically create a new refund
        entitlement, waive outstanding payment obligations or guarantee a place
        in a future cohort. Auto-Debit continues on the existing schedule unless
        AMDARI confirms otherwise in writing.
      </Copy>
      <Copy>
        Additional deferments, late deferment requests or extensions beyond the
        standard three-month period may attract a re-enrollment fee equivalent
        to thirty percent (30%) of the prevailing programme fee, where approved
        under AMDARI's Deferment Policy.
      </Copy>
      <Copy>
        All deferment-related financial arrangements shall be governed by
        AMDARI's Deferment Policy, the applicable enrollment agreement and
        mandatory legal requirements.
      </Copy>

      <Part>7. ADMINISTRATIVE AND PROCESSING FEES</Part>
      <Copy>
        A ten percent (10%) non-refundable administrative fee is incorporated
        into AMDARI's standard voluntary cancellation refund schedule and shall
        not be deducted separately from the refund percentages specified in
        Section 3.0.
      </Copy>
      <Copy>
        Any applicable third-party transaction or banking charges shall be
        disclosed and may only be deducted where permitted by the enrollment
        agreement and applicable law.
      </Copy>
      <Copy>
        No administrative fee shall be deducted from refunds where prohibited by
        law or where AMDARI is required to provide a full refund due to its
        failure to deliver contracted services.
      </Copy>

      <Part>8. SPECIAL CONSIDERATIONS</Part>
      <Copy>
        In cases involving medical emergencies, bereavement or other exceptional
        personal circumstances, AMDARI may consider partial refunds, deferment
        arrangements or other reasonable accommodations on a case-by-case basis.
      </Copy>
      <Copy>
        AMDARI may request reasonable and relevant supporting documentation
        where necessary to assess the circumstances of the request.
      </Copy>
      <Copy>
        Any discretionary arrangement shall be communicated in writing and shall
        not limit the Consultant's mandatory statutory rights.
      </Copy>

      <Part>9.0 GOVERNING LAW AND JURISDICTIONAL COMPLIANCE</Part>
      <Clause>9.1 Applicable Law</Clause>
      <Copy>
        This Refund Policy shall be interpreted and applied in accordance with
        the governing law specified in the Consultant's applicable enrollment
        agreement and AMDARI's Terms and Conditions, subject to mandatory
        consumer protection requirements.
      </Copy>

      <Clause>9.2 Jurisdiction-Specific Compliance</Clause>
      <Copy>
        AMDARI shall administer refund requests in accordance with the
        applicable contractual and consumer protection requirements of the
        jurisdiction governing the Consultant's enrollment, including:
      </Copy>
      <Numbered
        items={[
          "Nigeria: Applicable Nigerian consumer protection legislation, including the Federal Competition and Consumer Protection Act 2018.",
          "Canada: Applicable federal and provincial consumer protection legislation, including Alberta requirements where relevant.",
          "United Kingdom: Applicable consumer protection legislation, including the Consumer Rights Act 2015 and the Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013.",
        ]}
      />
      <Copy>
        The applicable governing law and dispute resolution procedures shall be
        determined in accordance with AMDARI's Terms and Conditions and the
        relevant enrollment agreement, without prejudice to mandatory statutory
        rights.
      </Copy>

      <Clause>9.3 Mandatory Statutory Rights</Clause>
      <Copy>
        Nothing in this Policy shall exclude, restrict or override any consumer
        protection right, statutory cancellation entitlement or remedy that
        cannot lawfully be excluded.
      </Copy>

      <Clause>9.4 Dispute Resolution</Clause>
      <Copy>
        Disputes arising from this Policy shall be addressed in accordance with
        the dispute resolution provisions of AMDARI's Terms and Conditions,
        without restricting any mandatory right to seek regulatory or judicial
        remedies.
      </Copy>

      <Part>10. POLICY REVIEW AND UPDATES</Part>
      <Copy>
        10.1 AMDARI shall periodically review this Refund Policy to ensure
        continued operational relevance, clarity and compliance with applicable
        laws.
      </Copy>
      <Copy>
        10.2 AMDARI reserves the right to amend this Policy to reflect changes
        in its programmes, administrative procedures or legal obligations.
      </Copy>
      <Copy>
        10.3 Material amendments affecting existing Consultants shall be
        communicated through AMDARI's official communication channels within a
        reasonable period before implementation, where required by applicable
        law.
      </Copy>
      <Copy>
        10.4 Amendments shall not retrospectively remove or materially reduce
        refund rights already accrued under an existing enrollment agreement,
        except where lawfully agreed or permitted by applicable law.
      </Copy>
      <Copy>
        10.5 Refund disputes and requests for clarification shall be reviewed by
        AMDARI in good faith, subject to applicable contractual terms, mandatory
        consumer protection requirements and applicable dispute resolution
        mechanisms.
      </Copy>

      <Part>11. CONTACT INFORMATION</Part>
      <Clause>11.1 Official Refund Submission Channel</Clause>
      <Copy>
        All refund requests must be submitted through the Consultant's Dashboard
        on AMDARI's Management System, using the designated refund request
        function. The Consultant's Dashboard serves as the official platform for
        submitting, managing and tracking refund requests.
      </Copy>

      <Clause>11.2 Refund Enquiries and Support</Clause>
      <Copy>
        Consultants requiring clarification regarding refund eligibility,
        processing timelines, payment reconciliation or the status of their
        requests may contact AMDARI's Finance Department through the following
        channels:
      </Copy>
      <Copy>
        Finance Department – AMDARI
        <br />
        Email: finance@amdari.io
        <br />
        Website: www.amdari.io
      </Copy>

      <Clause>11.3 Technical Assistance</Clause>
      <Copy>
        Consultants experiencing difficulties accessing their Dashboard or
        submitting refund requests may contact the Finance Department for
        assistance.
      </Copy>
      <Copy>
        Where necessary, AMDARI may authorise an alternative submission method.
        Such requests shall be documented in the Management System, and the
        original date of valid submission shall be preserved for determining
        refund eligibility.
      </Copy>

      <Clause>11.4 Communication and Response Timelines</Clause>
      <Copy>
        AMDARI shall ordinarily acknowledge refund-related enquiries within five
        (5) business days and make reasonable efforts to provide a response or
        resolution within ten (10) business days following acknowledgment.
      </Copy>
      <Copy>
        All formal refund applications shall be reviewed and processed in
        accordance with Section 5 of this Policy.
      </Copy>

      <Clause>11.5 Official Communications</Clause>
      <Copy>
        AMDARI shall communicate refund decisions, requests for additional
        information and relevant processing updates through the Consultant's
        Dashboard or other authorised communication channels.
      </Copy>
      <Copy>
        Consultants are responsible for maintaining accurate contact information
        and monitoring official communications relating to their refund
        requests.
      </Copy>

      <Part>CONCLUSION</Part>
      <Copy>
        At AMDARI, we are committed to fostering excellence, transparency, and
        accountability in every aspect of our relationship with our Consultants.
        We appreciate your trust in choosing AMDARI as a platform for your
        personal and professional growth.
      </Copy>
      <Copy>
        This Refund Policy reflects our commitment to fairness and integrity in
        all financial transactions, ensuring that every Consultant is treated
        with respect, fairness and consideration.
      </Copy>
      <Copy>Thank you for choosing AMDARI.</Copy>
      <Copy>
        We remain committed to supporting your learning journey and ensuring
        that your experience with us is rewarding, transparent, and
        value-driven.
      </Copy>
    </div>
  );
}
