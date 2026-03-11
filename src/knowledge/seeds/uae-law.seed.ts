export interface LawSeedEntry {
    title: string;
    source: string;
    category: string;
    article: string;
    content: string;
}

export const UAE_LAW_SEED: LawSeedEntry[] = [
    // ─── UAE LABOUR LAW ────────────────────────────────────────────────────────
    {
        title: 'Probation Period',
        source: 'Federal Decree-Law No. 33 of 2021',
        category: 'Labour Law',
        article: 'Article 9',
        content: `Probation Period — UAE Labour Law Article 9

The employer may place a new employee on probation for a maximum period of six (6) months from the date of commencement of work. Probation may not be imposed more than once for the same employee with the same employer.

During the probation period, either party may terminate the employment contract at any time, subject to the following:
- If the employer terminates, they must give the employee at least 14 days' written notice.
- If the employee wishes to leave to join another employer in the UAE, they must give 30 days' written notice. In this case, the new employer must compensate the first employer for recruitment costs if they fail to honour the 30-day notice.
- If the employee leaves to pursue employment outside the UAE, they need only give 14 days' notice.

No end-of-service gratuity is payable if an employee is dismissed or resigns during the probation period.`,
    },
    {
        title: 'Employment Contracts and Types',
        source: 'Federal Decree-Law No. 33 of 2021',
        category: 'Labour Law',
        article: 'Article 8',
        content: `Employment Contracts — UAE Labour Law Article 8

All employment contracts in the UAE must be on a fixed-term basis with a maximum duration of three (3) years, renewable for the same or lesser period. Employment on an unlimited-term basis was abolished under the new law. Existing unlimited-term contracts were required to be converted to fixed-term contracts by 1 February 2023.

Required elements of a UAE employment contract:
- Employer details (name, address, licence number)
- Employee details (name, nationality, qualifications, title)
- Contract start date and duration
- Agreed probation period (if any)
- Nature and location of work
- Working hours, rest days, and leave entitlements
- Agreed basic wage, allowances, and benefits
- Notice period for termination

Contracts must be in Arabic (the official language) with any translated version being supplementary only. In the event of conflict, the Arabic text prevails.`,
    },
    {
        title: 'Working Hours',
        source: 'Federal Decree-Law No. 33 of 2021',
        category: 'Labour Law',
        article: 'Article 17',
        content: `Working Hours — UAE Labour Law Article 17

Standard working hours are eight (8) hours per day or forty-eight (48) hours per week. However:

- During the Holy Month of Ramadan, working hours for Muslim employees are reduced by two (2) hours per day.
- Workers in hotels, cafes, guards, and similar roles may work up to 9 hours per day as determined by the Minister.
- Senior managerial staff and supervisors who have the authority to hire and fire are exempt from normal working hours.
- Working hours must include a rest period of at least one hour after every five continuous hours of work. Rest periods are not counted as part of working hours.

The maximum number of working hours on any given day (including overtime) shall not exceed twelve (12) hours.

Weekly rest days: Employees are entitled to one full paid day of rest per week, which is typically Friday. The employer may substitute Friday for another day.`,
    },
    {
        title: 'Overtime Pay',
        source: 'Federal Decree-Law No. 33 of 2021',
        category: 'Labour Law',
        article: 'Article 19',
        content: `Overtime — UAE Labour Law Article 19

An employer may ask an employee to work beyond standard hours in cases of necessity, provided total daily hours do not exceed twelve (12) hours.

Overtime compensation:
- Standard overtime (any hours beyond 8/day or 48/week): basic hourly wage + 25% premium.
- Overtime between 10:00 PM and 4:00 AM: basic hourly wage + 50% premium, unless the job nature requires night-shift working.

The employee can request compensatory time off equivalent to overtime hours, instead of financial compensation, with the employer's agreement.

Overtime is calculated on the basic salary only, not on allowances or other benefits.

Calculation formula:
- Hourly rate = (Monthly basic salary × 12) ÷ (52 weeks × weekly working hours)
- Standard OT pay per hour = Hourly rate × 1.25
- Night shift OT pay per hour = Hourly rate × 1.50`,
    },
    {
        title: 'Annual Leave',
        source: 'Federal Decree-Law No. 33 of 2021',
        category: 'Labour Law',
        article: 'Article 29',
        content: `Annual Leave — UAE Labour Law Article 29

Employees are entitled to paid annual leave as follows:
- 30 calendar days per year after completing one (1) year of continuous service.
- Two (2) calendar days per month if the employee has completed at least six (6) months but less than one (1) year.

Annual leave accrues and the employee is entitled to full remuneration (basic salary + allowances) during leave. Employers may schedule annual leave with or without the employee's prior approval, but must notify the employee at least one (1) month in advance.

Key rules:
- An employee may not waive their annual leave entitlement, and any agreement to do so is void.
- Employees may carry forward up to half of their annual leave to the following year if agreed with the employer.
- Upon termination, employees are entitled to leave pay for unused accrued leave calculated on the basic salary.
- Sick leave days that occur during annual leave are not counted as part of annual leave.
- Public holidays falling within an annual leave period do not count against leave days.`,
    },
    {
        title: 'Public Holidays',
        source: 'Federal Decree-Law No. 33 of 2021',
        category: 'Labour Law',
        article: 'Article 28',
        content: `Public Holidays — UAE Labour Law Article 28

Employees are entitled to paid public holidays as officially declared by the UAE Cabinet. Standard UAE public holidays include:

- New Year's Day (1 January) — 1 day
- Eid Al Fitr (end of Ramadan) — 3 days
- Arafat Day (Eid Al Adha Eve) — 1 day
- Eid Al Adha — 3 days
- Hijri New Year — 1 day
- Prophet Muhammad's Birthday — 1 day
- Commemoration Day (Martyrs' Day) — 1 day (30 November)
- UAE National Day (2–3 December) — 2 days

If an employee is required to work on a public holiday, they are entitled to either:
(a) A substitute day off, plus the full remuneration for the holiday worked, OR
(b) Full remuneration for the day worked, plus a 50% premium on their basic wage.`,
    },
    {
        title: 'Sick Leave',
        source: 'Federal Decree-Law No. 33 of 2021',
        category: 'Labour Law',
        article: 'Article 31',
        content: `Sick Leave — UAE Labour Law Article 31

After completing the probation period, employees are entitled to sick leave of up to 90 calendar days per year:
- First 15 days: full pay (100% of salary).
- Next 30 days: half pay (50% of salary).
- Remaining 45 days: unpaid.

Important conditions:
- The sick leave entitlement is per year, not per illness.
- Sick leave during probation is at the employer's discretion.
- Employees must notify the employer within 48 hours of incapacitation and must provide a medical certificate from an approved or government-licensed medical facility.
- An employee may not be dismissed while on sick leave. However, the employer may terminate after exhausting the 90-day entitlement if the employee is still unable to work.
- Critical illness days (e.g., quarantine, occupational disease) may be treated differently under ministerial resolutions.`,
    },
    {
        title: 'Maternity and Paternity Leave',
        source: 'Federal Decree-Law No. 33 of 2021',
        category: 'Labour Law',
        article: 'Article 30',
        content: `Maternity Leave — UAE Labour Law Article 30

Female employees are entitled to sixty (60) calendar days of maternity leave, of which:
- First 45 days: full pay.
- Next 15 days: half pay.

Maternity leave may commence up to 30 days before the expected date of delivery. If the child is born with a health condition requiring special care, the mother is entitled to an additional 30 days of unpaid leave.

In the event of the death of the child or a miscarriage, the mother is entitled to maternity leave from the date of the event.

Paternity leave: Male employees are entitled to five (5) working days of paid paternity leave, to be taken within 6 months of the child's birth.

Nursing hours: After returning from maternity leave, a nursing mother is entitled to two (2) nursing breaks per day, each lasting at least one hour, for up to six (6) months from the date of delivery. These breaks are counted as part of working hours and do not result in a pay deduction.`,
    },
    {
        title: 'Notice Period for Termination',
        source: 'Federal Decree-Law No. 33 of 2021',
        category: 'Labour Law',
        article: 'Articles 42–43',
        content: `Notice Period — UAE Labour Law Articles 42–43

Either party (employer or employee) may terminate a fixed-term employment contract for a valid reason by giving prior written notice. The notice period must be:
- Minimum 30 days
- Maximum 90 days

The parties may agree in the employment contract or otherwise on a notice period between 30 and 90 days. Both parties are bound by the same notice period.

Garden leave / Payment in lieu:
- The employer may place the employee on "garden leave" during the notice period — i.e., the employee stays at home but continues to receive full salary.
- The employer may pay the employee the salary for the notice period in lieu of working notice, thereby bringing the employment to an immediate end.

If the employer terminates without notice or with insufficient notice:
- The employee is entitled to receive compensation equal to the salary for the unexpired notice period.

If the employee resigns without notice:
- The employer may deduct an amount equal to the employee's salary for the unexpired notice period from any dues payable to the employee.`,
    },
    {
        title: 'Valid Reasons for Termination by Employer',
        source: 'Federal Decree-Law No. 33 of 2021',
        category: 'Labour Law',
        article: 'Article 42',
        content: `Valid Reasons for Termination by Employer — UAE Labour Law Article 42

An employer may terminate an employee's contract for legitimate work-related reasons, including:
- Restructuring of the business (merger, acquisition, change in legal form)
- Redundancy due to technological advancement or automation
- Permanent closure of the establishment or project
- Insolvency or financial distress (subject to court order)
- Expiry of a fixed-term contract without renewal
- Employee's continuous failure to meet performance targets, after being given a reasonable opportunity to improve and being notified in writing
- Breach of contract terms or violation of workplace policies

Arbitrary dismissal: If an employer terminates an employee without a valid reason, the employee is entitled to compensation equal to three (3) months of total salary (or as determined by the court, based on damage suffered and years of service), in addition to all other end-of-service entitlements.`,
    },
    {
        title: 'Summary Dismissal (Termination Without Notice)',
        source: 'Federal Decree-Law No. 33 of 2021',
        category: 'Labour Law',
        article: 'Article 44',
        content: `Summary Dismissal Without Notice or Gratuity — UAE Labour Law Article 44

An employer may dismiss an employee immediately (without notice and without end-of-service gratuity) if the employee:
(a) Assumes a false identity or submits fraudulent documents
(b) Causes material losses to the employer through intentional negligence (after an investigation)
(c) Violates workplace safety rules, causing serious danger to colleagues or the facility
(d) Discloses confidential employer information to competitors
(e) Is convicted by a UAE court of a crime involving dishonesty, honour, or public morality
(f) Is found in an intoxicated or drugged state during working hours
(g) Commits assault (physical or verbal abuse) on the employer, manager, or colleagues during work
(h) Commits gross misconduct violating public morals in the workplace
(i) Illegally absent without valid reason for more than 20 intermittent days or 7 consecutive days in a single year

The employee must be given the opportunity to present their defence in writing before dismissal, except where the conduct poses immediate risk to safety or security.`,
    },
    {
        title: 'End of Service Gratuity',
        source: 'Federal Decree-Law No. 33 of 2021',
        category: 'Labour Law',
        article: 'Article 51',
        content: `End of Service Gratuity (EOSG) — UAE Labour Law Article 51

Upon termination of employment (by the employer or by the employee's resignation), employees are entitled to an End of Service Gratuity (EOSG) based on the employee's basic salary:

Calculation:
- For each of the first 5 years of continuous service: 21 calendar days' basic salary.
- For each year beyond 5 years: 30 calendar days' basic salary.

The total gratuity must not exceed two (2) years' basic salary.

Key rules:
- EOSG is calculated on the last drawn basic salary (excluding allowances, bonuses, commissions).
- Employees are entitled to EOSG if they complete at least one year of continuous service, except:
  - No gratuity is payable for resignation with less than 1 year of service.
  - No gratuity is payable for summary dismissal under Article 44.
- Gratuity must be paid within 14 days of the employment termination date.
- If the employer delays payment beyond 14 days, the employee may refer the matter to MOHRE.

Example (basic salary AED 10,000/month, 7 years service):
- First 5 years: (10,000 ÷ 30) × 21 × 5 = AED 35,000
- Next 2 years: (10,000 ÷ 30) × 30 × 2 = AED 20,000
- Total EOSG = AED 55,000`,
    },
    {
        title: 'Non-Compete Clause',
        source: 'Federal Decree-Law No. 33 of 2021',
        category: 'Labour Law',
        article: 'Article 10',
        content: `Non-Compete Clause — UAE Labour Law Article 10

Employers may include a non-compete clause in the employment contract, restricting the employee from joining a competing business after termination. A valid non-compete clause must:
- Be in writing (part of the employment contract or a separate agreement)
- Be limited to a specific geographic area (e.g., within the UAE, or a particular emirate)
- Be limited to a specific time period, not exceeding two (2) years from the termination date
- Be specific to the type of work performed — it must not be so broad as to prevent the employee from finding other employment generally

A non-compete clause is enforceable only against employees who know business secrets and whose contact with clients could cause significant harm to the employer if they join a competitor.

An employer cannot rely on a non-compete clause if they terminated the employee without valid reason or committed a material breach of contract.

Violation: If the employee breaches a valid non-compete clause, the employer may claim compensation for actual damages.`,
    },
    {
        title: 'Employment of Domestic Workers',
        source: 'Federal Decree-Law No. 9 of 2022',
        category: 'Labour Law',
        article: 'Key Provisions',
        content: `Domestic Workers Law — Federal Decree-Law No. 9 of 2022

The Domestic Workers Law regulates the employment of household staff in the UAE, including housemaids, drivers, nannies, cooks, and similar help.

Key entitlements of domestic workers:
- Minimum 8 hours rest per day (with at least 8 consecutive hours)
- One paid day off per week
- 30 calendar days paid annual leave per year after one year of service
- Medical care and treatment at the employer's expense
- End of service gratuity: one month's salary for each year of service after one year of employment
- Round-trip air ticket to the country of origin at the end of the contract
- Decent accommodation and appropriate food
- Safe working environment

Prohibited actions by the employer:
- Confiscating travel documents (this is a criminal offence)
- Withholding wages for more than one month without a valid reason
- Forcing the worker to perform work other than agreed

Recruitment: Domestic workers must be recruited through licensed agencies, and the contract must be registered with the government.`,
    },

    // ─── GOLDEN VISA ─────────────────────────────────────────────────────────
    {
        title: 'UAE Golden Visa — Overview and Eligibility',
        source: 'Federal Decree-Law No. 65 of 2021 / Cabinet Resolution No. 65 of 2020',
        category: 'Golden Visa',
        article: 'General Provisions',
        content: `UAE Golden Visa (Long-Term Residency) — Overview

The UAE Golden Visa is a long-term renewable residency visa valid for ten (10) years. It was introduced to attract and retain outstanding talents and investors. Golden Visa holders can live, work, study, and do business in the UAE without needing a national sponsor.

Eligibility categories:
1. Investors in Public Investments — Minimum investment of AED 2 million in UAE public investment funds or AED 2 million in a commercial or industrial company (or AED 500,000 through a bank loan)
2. Real Estate Investors — Own UAE property worth at least AED 2 million (can include mortgaged property with bank confirmation)
3. Entrepreneurs — Own a project with a minimum capital of AED 500,000 OR have a business approved by an accredited business incubator
4. Specialized Talents — Scientists, innovators, or professionals with a Bachelor's degree + 5 years' UAE experience in a strategic sector with a minimum monthly salary of AED 30,000, OR a postgraduate degree with minimum monthly salary AED 30,000
5. Outstanding Students — Students with GPA 3.75 or higher from UAE universities; top international university graduates
6. Doctors and Nurses — Specialised medical professionals
7. Humanitarian Pioneers — Individuals with contributions to humanitarian work

Benefits of Golden Visa:
- 10-year renewable residency
- Ability to sponsor spouse and children (of all ages)
- Sponsorship of unlimited domestic workers
- Ability to stay outside UAE for more than 6 months without the visa expiring (does not apply to Investor category under some rules)
- Business establishment without local sponsor requirement`,
    },
    {
        title: 'Golden Visa for Skilled Professionals',
        source: 'Cabinet Resolution No. 65 of 2020 (as amended)',
        category: 'Golden Visa',
        article: 'Skilled Professionals Category',
        content: `Golden Visa for Skilled Professionals and Talented Employees — UAE

Skilled professionals and talented individuals who are residents of the UAE can apply for a 10-year Golden Visa if they meet the criteria for any of the following professions:

Scientific and Research Professionals:
- Doctors, pharmacists, engineers (particularly in strategic sectors)
- Computer scientists, AI experts, data analysts
- Mathematical and physical scientists
- Licensed scientists and researchers with significant publications or patents

Technical and Creative Professionals (since 2024 expansions):
- Creatives in culture and arts sector (e.g., visual artists, writers, directors) as approved by Ministry of Culture
- Athletes with outstanding international achievements as approved by relevant authorities

Educational Staff:
- University professors and academic faculty
- School teachers with specialisations in STEM subjects

Employed Professionals:
- A monthly basic salary of not less than AED 30,000
- Employment in a private company classified as first-class with MOHRE or equivalent rating
- Holding a valid UAE residency with at least 3 years remaining

Application process:
1. Get approval from the relevant federal or local authority for your sector
2. Apply through the Federal Authority for Identity, Citizenship, Customs and Ports Security (ICP) or via the UAE Golden Visa portal (gdrfad.gov.ae for Dubai, or ICP app nationwide)
3. Medical fitness test and Emirates ID issuance`,
    },

    // ─── COMMERCIAL LAW ──────────────────────────────────────────────────────
    {
        title: 'Free Zone Company Formation',
        source: 'Federal Decree-Law No. 32 of 2021 / Free Zone Authority Regulations',
        category: 'Commercial Law',
        article: 'Free Zone Entities',
        content: `UAE Free Zone Company Formation

UAE free zones offer 100% foreign ownership, full profit repatriation, and customs duty exemptions. There are over 45 free zones across the UAE, each regulated by its own Free Zone Authority (FZA).

Common free zone entity types:
- Free Zone Establishment (FZE): single shareholder
- Free Zone Company (FZC): 2 or more shareholders
- Branch of a foreign company

Major free zones by emirate:
- Dubai: DIFC, JAFZA, DMCC, DAFZA, Dubai Internet City, Dubai Media City
- Abu Dhabi: ADGM, Kizad, twofour54, KIZAD
- Sharjah: SAIF Zone, SHAMS
- Ajman: AFZA; Ras Al Khaimah: RAKEZ; Fujairah: FFZA; Umm Al Quwain: UAQFZ

Steps to form a free zone company:
1. Choose the suitable free zone based on business activity
2. Select a legal structure (FZE / FZC / Branch)
3. Submit application: business plan, passport copies, bank references
4. Obtain initial approval and reserve trade name
5. Sign MoA / AoA (for FZC) or Formation Document (for FZE)
6. Pay fees and lease office space (flexi-desk or physical)
7. Receive trade licence

Restrictions: Free zone companies may generally not conduct direct commercial activities in the UAE mainland without a Mainland Distributor or a licence from the Department of Economy and Tourism.

Note: Following UAE CT Law (Corporate Tax) effective 2023, free zone entities remain subject to 0% CT on qualifying income but must maintain substance requirements.`,
    },
    {
        title: 'UAE Corporate Tax (CT)',
        source: 'Federal Decree-Law No. 47 of 2022',
        category: 'Commercial Law',
        article: 'Overview of Corporate Tax Law',
        content: `UAE Corporate Tax (CT) — Federal Decree-Law No. 47 of 2022

The UAE introduced a federal Corporate Tax (CT) effective for financial years beginning on or after 1 June 2023.

Standard rates:
- 0% on taxable income up to AED 375,000
- 9% on taxable income exceeding AED 375,000
- 0% for Qualifying Free Zone Persons on qualifying income (subject to conditions)
- Multinationals within OECD Pillar Two scope (revenue ≥ EUR 750M): 15% under the global minimum tax rules

Who is subject to CT?
- UAE-incorporated companies and foreign companies managed/controlled from UAE
- Natural persons conducting business in the UAE with revenue exceeding AED 1 million
- Free zone entities are subject to CT (at 0% if qualifying), but must register and file returns

Exemptions:
- UAE federal and emirate governments and government-controlled entities
- Extractive businesses (oil, gas, mineral resources) — previously taxed under individual emirate laws
- Qualifying public benefit organisations (charities)
- Investment funds meeting specific conditions
- Dividends, capital gains, and other income from qualifying shareholdings (participation exemption)

Key compliance obligations:
- Register with the Federal Tax Authority (FTA) for CT
- Maintain IFRS-compliant financial records
- File annual CT returns; payment due 9 months after financial year end
- Transfer pricing rules apply (arm's length principle, documentation for transactions ≥ AED 40M)`,
    },
    {
        title: 'Value Added Tax (VAT)',
        source: 'Federal Decree-Law No. 8 of 2017',
        category: 'Commercial Law',
        article: 'VAT Registration and Rates',
        content: `UAE Value Added Tax (VAT) — Federal Decree-Law No. 8 of 2017

VAT was introduced in the UAE on 1 January 2018 at a standard rate of 5%.

Registration thresholds:
- Mandatory registration if taxable supplies/imports in the past 12 months exceed AED 375,000 per year
- Voluntary registration if taxable supplies/imports are between AED 187,500 and AED 375,000 per year

Standard-rated (5%) supplies include: most goods and services
Zero-rated (0%) supplies include:
- Exports of goods and services outside the UAE
- International transport and related services
- Certain educational services
- Certain healthcare services
- Crude oil, natural gas, and related products (specific supplies)
- Newly built residential properties (first supply)

Exempt supplies (no VAT, no input tax recovery):
- Local passenger transport
- Bare land
- Residential properties (after first supply)
- Financial services (margin-based)
- Life insurance

Filing: VAT returns are filed quarterly (or monthly for large businesses) with the Federal Tax Authority (FTA). Late filing incurs administrative penalties.`,
    },

    // ─── EMPLOYMENT DISPUTE RESOLUTION ────────────────────────────────────────
    {
        title: 'Employment Dispute Resolution and MOHRE Complaints',
        source: 'Federal Decree-Law No. 33 of 2021 / Cabinet Resolution procedures',
        category: 'Labour Law',
        article: 'Articles 54–56',
        content: `Employment Dispute Resolution — UAE Labour Law Articles 54–56

If an employment dispute cannot be resolved between the employer and employee directly, either party may file a complaint with the Ministry of Human Resources and Emiratisation (MOHRE).

MOHRE Complaint Process:
1. File a complaint via the MOHRE website, app (UAE Ministry of Human Resources), or a MOHRE service centre.
2. MOHRE will attempt conciliation within 15 days (extendable). If mediation succeeds, a settlement agreement is signed — this is legally binding.
3. If mediation fails, MOHRE refers the case to the competent Labour Court within 2 weeks.

Labour Court:
- Labour cases must be filed by the employee within one year of the entitlement accruing, or one year from termination date.
- Court proceedings are expedited for labour cases.
- Court fees are waived for employees with claims under AED 100,000.
- Courts may award: unpaid wages, EOSG, notice pay, annual leave pay, arbitrary dismissal compensation, other damages.

WPS (Wage Protection System):
- Employers with 10+ workers must pay wages via the electronic WPS by the last day of the wage period.
- Non-compliance results in fines, recruitment bans, and downgrading of company labour classification.

Ministry Classification System:
- MOHRE classifies companies from A to E based on compliance. Class A employers get preferential access to work permits; Class D and E face restrictions.`,
    },
];
