import { Copy, Part } from "./section";

function Letters({ items }: { items: string[] }) {
  return (
    <ol className="list-[lower-alpha] space-y-1 pl-5 text-[15px] leading-7">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ol>
  );
}

export function AutoDebitPolicy() {
  return (
    <div className="space-y-3">
      <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
        Auto Debit Policy
      </h2>

      <Part>1.0 PURPOSE AND SCOPE</Part>
      <Copy>
        The AMDARI End-of-Year (EOY) Payment Discount is a limited-time
        promotional initiative designed to provide eligible Consultants with a
        twenty percent (20%) discount on outstanding tranche and balance
        payments successfully processed during December 2026.
      </Copy>
      <Copy>
        Participation in this promotion is voluntary and requires Consultants to
        actively redeem the promotional offer through their Internship
        Management System (IMS) account.
      </Copy>
      <Copy>
        These Promotional Terms and Conditions shall be read alongside AMDARI's
        Terms and Conditions, Payment Policy, Refund Policy and the
        Consultant's applicable enrolment agreement.
      </Copy>

      <Part>2. PROMOTIONAL PERIOD AND ELIGIBILITY</Part>
      <Copy>
        2.1 The promotion shall be available from 1 December 2026 to 31 December
        2026, inclusive, in accordance with the time zone communicated by
        AMDARI.
      </Copy>
      <Copy>
        2.2 The promotion applies exclusively to eligible outstanding tranche
        and balance payments successfully processed during the promotional
        period.
      </Copy>
      <Copy>
        2.3 The promotional discount shall not automatically apply to existing
        payment plans, scheduled automatic debits, outstanding invoices or
        contractual payment obligations.
      </Copy>
      <Copy>
        2.4 Consultants may redeem the promotional discount on multiple eligible
        tranche payments processed during December 2026, provided the
        promotional code is successfully applied to each eligible payment before
        the applicable processing deadline.
      </Copy>
      <Copy>
        2.5 Payments successfully processed before or after the promotional
        period shall not qualify for the discount, except where otherwise
        required by applicable law.
      </Copy>
      <Copy>
        2.6 The promotional discount shall not constitute a permanent or
        retrospective reduction in the Consultant's original programme fee.
      </Copy>
      <Copy>
        2.7 Any outstanding tranche or balance remaining unpaid following the
        expiration of the promotional period shall remain payable at the
        applicable contractual amount, without the promotional discount.
      </Copy>

      <Part>3. MANDATORY MANUAL APPLICATION OF PROMOTIONAL CODE</Part>
      <Copy>
        3.1 Existing tranche payments are processed through automatic debit
        arrangements established under the Consultant's applicable payment
        agreement.
      </Copy>
      <Copy>
        3.2 To benefit from the EOY promotional discount, Consultants must:
      </Copy>
      <Letters
        items={[
          "Log into their personal IMS account;",
          "Navigate to the relevant payment or outstanding balance section;",
          "Identify their upcoming scheduled tranche payment;",
          "Manually enter and apply the designated EOY promotional code to the upcoming payment;",
          "Verify that the promotional discount has been successfully applied and that the revised payment amount is correctly displayed;",
          "Accept the applicable Promotional Terms and Conditions; and",
          "Complete the promotional redemption process before the applicable payment processing deadline.",
        ]}
      />
      <Copy>
        3.3 The promotional code must be successfully applied to each eligible
        tranche payment for which the Consultant wishes to receive the discount.
      </Copy>
      <Copy>
        3.4 Receipt of a promotional email, notification, announcement or
        promotional code shall not constitute automatic redemption of the
        promotional offer.
      </Copy>
      <Copy>
        3.5 Logging into the IMS, viewing the promotional offer or entering the
        promotional code without successfully completing the redemption process
        shall not qualify a Consultant for the discount.
      </Copy>
      <Copy>
        3.6 Consultants are responsible for completing the promotional
        redemption process sufficiently in advance of their scheduled automatic
        debit and before the processing deadline communicated by AMDARI.
      </Copy>
      <Copy>
        3.7 Consultants experiencing difficulties applying the promotional code
        should contact AMDARI's Finance Department before the applicable payment
        enters processing.
      </Copy>

      <Part>4. EXISTING AUTOMATIC DEBIT ARRANGEMENTS</Part>
      <Copy>
        4.1 The introduction of the EOY promotion shall not automatically amend,
        cancel, suspend or otherwise modify any existing recurring payment
        authorisation, automatic debit arrangement or contractual payment
        schedule.
      </Copy>
      <Copy>
        4.2 Unless the Consultant successfully applies the promotional code to
        an eligible upcoming tranche payment before the applicable processing
        deadline, AMDARI shall continue to process the scheduled automatic debit
        at the original contractual amount under the existing valid payment
        authorisation.
      </Copy>
      <Copy>
        4.3 Where no promotional code has been successfully applied, a payment
        processed in accordance with the Consultant's existing valid automatic
        debit authorisation shall not constitute an overcharge, incorrect
        payment or unauthorised transaction solely because a promotional
        discount was available.
      </Copy>
      <Copy>
        4.4 AMDARI shall not be obligated to suspend, delay or interrupt an
        existing scheduled payment solely to provide a Consultant with an
        additional opportunity to redeem the promotional offer.
      </Copy>
      <Copy>
        4.5 Any promotional code applied after an automatic debit has entered
        processing or has been successfully completed shall not retrospectively
        alter that transaction.
      </Copy>
      <Copy>
        4.6 Participation in the promotion shall not automatically change the
        Consultant's existing payment dates, extend payment deadlines or waive
        outstanding payment obligations.
      </Copy>
      <Copy>
        4.7 Nothing in this section shall restrict a Consultant's lawful right
        to amend or withdraw a recurring payment authorisation. Withdrawal of a
        payment authorisation shall not, in itself, discharge any valid
        outstanding contractual payment obligation.
      </Copy>

      <Part>5. NO RETROSPECTIVE DISCOUNTS, REFUNDS OR ADJUSTMENTS</Part>
      <Copy>
        5.1 The EOY promotional discount shall not be retrospectively applied to
        payments that have already entered processing or have been successfully
        completed.
      </Copy>
      <Copy>
        5.2 Failure to manually apply the promotional code before the applicable
        payment processing deadline shall not, in itself, constitute grounds
        for:
      </Copy>
      <Letters
        items={[
          "A full or partial refund;",
          "Reimbursement of the promotional discount difference;",
          "Retrospective application of the promotional code;",
          "Cancellation or reversal of a completed payment;",
          "A credit against future tranche payments;",
          "Reallocation of payments to another programme, cohort or service;",
          "Adjustment of a previously settled invoice; or",
          "Any other financial compensation arising solely from failure to redeem the promotional offer.",
        ]}
      />
      <Copy>
        5.3 Consultants who fail to redeem the promotional offer before their
        scheduled automatic debit is processed shall not be entitled to claim
        the twenty percent (20%) discount difference solely on the basis that
        the promotion was available at the time of payment.
      </Copy>
      <Copy>
        5.4 AMDARI shall not be obligated to refund a successfully processed
        automatic debit for the purpose of allowing the Consultant to repeat the
        transaction using the promotional code.
      </Copy>
      <Copy>
        5.5 Failure to receive, read, acknowledge or act upon promotional
        communications shall not, in itself, create an entitlement to a
        retrospective discount, refund or financial adjustment, provided AMDARI
        has complied with its applicable contractual and legal obligations.
      </Copy>
      <Copy>
        5.6 Consultants who become aware of the promotion after their scheduled
        automatic debit has been processed shall not be entitled to
        retrospective promotional adjustments solely on that basis.
      </Copy>
      <Copy>
        5.7 Payments completed before the commencement of the promotional period
        shall not qualify for a refund, credit or adjustment solely because the
        EOY promotional offer provides more favourable payment terms.
      </Copy>
      <Copy>
        5.8 Nothing in this section shall restrict any entitlement arising from
        a verified billing error, duplicate payment, unauthorised transaction,
        misleading promotional representation, failure to honour a validly
        redeemed promotional discount or mandatory statutory consumer protection
        right.
      </Copy>

      <Part>6. REFUNDS ON PROMOTIONAL PAYMENTS</Part>
      <Copy>
        6.1 All payments processed under this promotion shall remain subject to
        AMDARI's applicable Refund Policy, enrolment agreement and mandatory
        statutory requirements.
      </Copy>
      <Copy>
        6.2 Participation in the EOY promotion shall not create any additional
        refund entitlement or restart, extend or otherwise alter the
        Consultant's original refund eligibility period.
      </Copy>
      <Copy>
        6.3 Where a Consultant qualifies for a refund under the applicable Refund
        Policy or mandatory law, the refund shall be calculated based on the
        actual eligible amount paid by the Consultant after application of the
        promotional discount.
      </Copy>
      <Copy>
        6.4 The promotional discount represents a conditional reduction in the
        amount payable and does not constitute a cash payment, refundable
        credit, deposit or monetary contribution made by the Consultant.
      </Copy>
      <Copy>
        6.5 The monetary value of the promotional discount shall not be included
        in any refund calculation, reimbursement or compensation, except where
        required by applicable law.
      </Copy>
      <Copy>
        6.6 Where a Consultant has already exceeded the applicable refund
        eligibility period, participation in the EOY promotion shall not
        reinstate or create a new contractual refund entitlement.
      </Copy>
      <Copy>
        6.7 AMDARI shall not process duplicate reimbursements for amounts already
        recovered through a chargeback, payment reversal or other reimbursement
        mechanism.
      </Copy>
      <Copy>
        6.8 All applicable refund percentages, administrative fees and lawful
        deductions shall be determined in accordance with AMDARI's Refund
        Policy, without duplicating deductions already incorporated into that
        Policy.
      </Copy>

      <Part>7. CHARGEBACKS, PAYMENT DISPUTES AND REVERSALS</Part>
      <Copy>
        7.1 A scheduled automatic debit processed at the original contractual
        amount under a valid existing payment authorisation shall not become
        unauthorised solely because the Consultant failed to apply an available
        promotional code.
      </Copy>
      <Copy>
        7.2 Failure to redeem the EOY promotional discount shall not, in itself,
        establish that a payment was incorrectly processed, duplicated,
        fraudulent or unauthorised.
      </Copy>
      <Copy>
        7.3 Consultants are encouraged to contact AMDARI's Finance Department to
        resolve payment-related concerns before initiating a payment dispute
        with their financial institution or payment service provider, where
        reasonably practicable.
      </Copy>
      <Copy>
        7.4 AMDARI reserves the right to contest chargebacks, payment reversals
        and disputes that it reasonably considers unsupported, inaccurate,
        fraudulent or inconsistent with the applicable contractual payment
        arrangements.
      </Copy>
      <Copy>
        7.5 In responding to a payment dispute, AMDARI may provide relevant
        supporting evidence to its payment service providers, financial
        institutions or other authorised parties, in accordance with applicable
        privacy and data protection requirements, including:
      </Copy>
      <Letters
        items={[
          "The Consultant's enrolment agreement;",
          "Existing automatic debit and recurring payment authorisation records;",
          "The agreed contractual payment schedule;",
          "Transaction and invoice records;",
          "IMS promotional code application records;",
          "Promotional redemption timestamps;",
          "Applicable Terms and Conditions and acceptance records;",
          "Relevant programme access, attendance and participation records; and",
          "Relevant communications and promotional notifications.",
        ]}
      />
      <Copy>
        7.6 Where a discounted payment is successfully reversed or charged back,
        AMDARI may withdraw the promotional discount associated with that
        transaction to the extent permitted by applicable law and the applicable
        contractual terms.
      </Copy>
      <Copy>
        7.7 Where a valid contractual payment obligation remains outstanding
        following a payment reversal or chargeback, AMDARI may reinstate the
        applicable outstanding balance, taking into account any lawful refund
        entitlement and amounts already recovered.
      </Copy>
      <Copy>
        7.8 A payment reversal or chargeback shall not automatically constitute
        cancellation of the Consultant's enrolment agreement or discharge any
        valid outstanding contractual payment obligations.
      </Copy>
      <Copy>
        7.9 AMDARI reserves the right to pursue recovery of valid outstanding
        contractual payment obligations through lawful means, subject to
        applicable consumer protection requirements.
      </Copy>
      <Copy>
        7.10 Nothing in these Promotional Terms and Conditions shall prevent a
        Consultant from exercising a legitimate chargeback, payment dispute,
        refund or cancellation right available under applicable law or payment
        service provider rules.
      </Copy>

      <Part>8. FAILED AUTOMATIC DEBITS AND PAYMENT RETRIES</Part>
      <Copy>
        8.1 Applying the promotional code shall not constitute successful
        redemption unless the associated eligible payment is successfully
        completed during the promotional period.
      </Copy>
      <Copy>
        8.2 Where an automatic debit fails due to insufficient funds, expired
        payment details, declined authorisation or other payment-related issues,
        the Consultant shall remain responsible for settling the outstanding
        payment.
      </Copy>
      <Copy>
        8.3 Where an eligible failed payment is successfully retried during the
        promotional period, the discount may remain applicable, provided the
        promotional code remains valid and successfully applied to the relevant
        transaction.
      </Copy>
      <Copy>
        8.4 Payments successfully processed after the promotional period shall
        not ordinarily qualify for the promotional discount, even where the
        original payment attempt occurred during December 2026.
      </Copy>
      <Copy>
        8.5 A failed payment or unsuccessful promotional redemption shall not
        automatically extend the promotional period, alter existing payment
        deadlines or waive contractual payment obligations.
      </Copy>
      <Copy>
        8.6 Where a discounted payment fails and remains unpaid upon expiration
        of the promotional period, the applicable outstanding tranche shall
        revert to its original contractual amount, subject to applicable law and
        any express written arrangement with AMDARI.
      </Copy>

      <Part>9. EFFECT ON EXISTING ENROLMENT AND PAYMENT OBLIGATIONS</Part>
      <Copy>
        9.1 Participation in the EOY promotion shall not automatically amend the
        Consultant's existing enrolment agreement, except to the extent of the
        discount validly redeemed.
      </Copy>
      <Copy>
        9.2 Any outstanding tranche or programme balance not successfully settled
        during the promotional period shall remain payable in accordance with
        the Consultant's existing contractual payment arrangements.
      </Copy>
      <Copy>
        9.3 The promotional discount shall not automatically create an
        entitlement to:
      </Copy>
      <Letters
        items={[
          "Programme deferment;",
          "Programme switching;",
          "Re-enrolment;",
          "Additional internship, consulting simulation or professional development opportunities;",
          "Extension of programme access;",
          "Extension of payment deadlines; or",
          "Waiver of other outstanding financial obligations.",
        ]}
      />
      <Copy>
        9.4 Consultants who elect not to participate in the promotion shall
        remain subject to their existing contractual payment terms.
      </Copy>
      <Copy>
        9.5 Participation in the promotion shall not automatically alter the
        terms of any existing scholarship, sponsorship, instalment arrangement
        or other contractual financial concession, except to the extent of the
        discount validly redeemed.
      </Copy>
      <Copy>
        9.6 All requests for programme deferment, programme switching or
        re-enrolment shall continue to be assessed independently in accordance
        with AMDARI's applicable policies.
      </Copy>

      <Part>10. PROMOTIONAL MISUSE AND TECHNICAL ERRORS</Part>
      <Copy>
        10.1 AMDARI reserves the right to investigate suspected fraudulent
        activity, duplicate promotional applications, manipulation of payment
        systems or other misuse of the promotional offer.
      </Copy>
      <Copy>
        10.2 Where promotional misuse is reasonably established, AMDARI may
        invalidate the improperly obtained discount and recover any resulting
        lawful outstanding balance.
      </Copy>
      <Copy>
        10.3 AMDARI reserves the right to correct genuine technical,
        administrative or pricing errors, subject to applicable law.
      </Copy>
      <Copy>
        10.4 Where a Consultant has successfully applied a valid promotional
        code before the applicable processing deadline, but the discount is not
        honoured due to a verified error attributable to AMDARI or its payment
        systems, AMDARI shall investigate and provide an appropriate correction
        or remedy.
      </Copy>
      <Copy>
        10.5 Consultants reporting promotional redemption errors may be required
        to provide relevant transaction information to assist with the
        investigation.
      </Copy>

      <Part>11. COMBINATION WITH OTHER PROMOTIONAL OFFERS</Part>
      <Copy>
        11.1 The EOY promotional discount may not be combined with another
        promotional code or additional discretionary payment concession on the
        same transaction, unless expressly authorised by AMDARI.
      </Copy>
      <Copy>
        11.2 Existing contractual discounts or scholarships already reflected in
        the Consultant's outstanding balance shall not be withdrawn solely
        because the Consultant participates in this promotion.
      </Copy>
      <Copy>
        11.3 The promotional code cannot be exchanged for cash, transferred for
        monetary consideration or redeemed independently of an eligible
        programme payment.
      </Copy>
      <Copy>
        11.4 The promotional discount shall not create an entitlement to
        additional referral bonuses, cashback, rewards or financial incentives
        unless expressly provided under a separate applicable promotional
        arrangement.
      </Copy>

      <Part>12. AMENDMENT AND WITHDRAWAL OF PROMOTION</Part>
      <Copy>
        12.1 AMDARI reserves the right to amend, suspend or withdraw the
        promotion prospectively where reasonably necessary due to technical
        issues, fraudulent activity, regulatory requirements or circumstances
        beyond its reasonable control.
      </Copy>
      <Copy>
        12.2 Material amendments shall be communicated through AMDARI's official
        communication channels.
      </Copy>
      <Copy>
        12.3 No amendment or withdrawal shall retrospectively invalidate a
        promotional discount validly redeemed before the effective date of such
        amendment or withdrawal, except where lawfully permitted.
      </Copy>

      <Part>13. GOVERNING LAW AND CONSUMER PROTECTION</Part>
      <Copy>
        13.1 These Promotional Terms and Conditions shall be interpreted in
        accordance with the governing law specified in the Consultant's
        applicable enrolment agreement and AMDARI's Terms and Conditions.
      </Copy>
      <Copy>
        13.2 AMDARI shall administer the promotion in accordance with applicable
        contractual, consumer protection, promotional advertising and payment
        requirements across its relevant operating jurisdictions, including
        Nigeria, Canada and the United Kingdom.
      </Copy>
      <Copy>
        13.3 Nothing in these Promotional Terms and Conditions shall exclude,
        restrict or override any mandatory statutory consumer protection right
        or remedy that cannot lawfully be excluded.
      </Copy>
      <Copy>
        13.4 Any dispute arising from this promotion shall be addressed in
        accordance with the applicable dispute resolution provisions of AMDARI's
        Terms and Conditions, without restricting any mandatory right to seek
        regulatory, financial institution or judicial remedies.
      </Copy>

      <Part>14. ACCEPTANCE OF PROMOTIONAL TERMS</Part>
      <Copy>
        14.1 Consultants shall be provided with access to these Promotional
        Terms and Conditions through the IMS and AMDARI's official promotional
        communication channels.
      </Copy>
      <Copy>
        14.2 Before redeeming the promotional offer, Consultants shall be
        required to expressly accept these Promotional Terms and Conditions.
      </Copy>
      <Copy>
        14.3 By accepting these Promotional Terms and Conditions, the Consultant
        acknowledges that:
      </Copy>
      <Letters
        items={[
          "Participation in the promotion is voluntary;",
          "The promotional discount is not automatically applied to scheduled automatic debits;",
          "The promotional code must be manually applied through the IMS before the applicable payment processing deadline;",
          "The Consultant is responsible for verifying successful application of the promotional discount;",
          "Existing automatic debit arrangements remain effective unless validly amended or cancelled;",
          "Failure to apply the promotional code does not, in itself, create an entitlement to a retrospective discount, refund, payment reversal, credit or financial compensation;",
          "The promotion does not restart or extend any existing refund eligibility period; and",
          "All payments remain subject to AMDARI's Refund Policy and mandatory statutory consumer protection requirements.",
        ]}
      />

      <Part>15. CONTACT INFORMATION</Part>
      <Copy>
        Consultants experiencing difficulties applying the promotional code or
        requiring clarification regarding the promotion should contact AMDARI's
        Finance Department before their scheduled automatic debit enters
        processing.
      </Copy>
      <Copy>
        AMDARI — Finance Department
        <br />
        Email: finance@amdari.io
        <br />
        Website: www.amdari.io
      </Copy>
    </div>
  );
}
