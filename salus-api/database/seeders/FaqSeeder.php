<?php

namespace Database\Seeders;

use App\Models\Faq;
use Illuminate\Database\Seeder;

class FaqSeeder extends Seeder
{
    public function run(): void
    {
        $faqs = [
            // General
            ['question' => 'What is Salus Trust?', 'answer' => 'Salus Trust is a Catholic faith-based Health Maintenance Organisation (HMO) committed to providing accessible, ethical, and compassionate healthcare to every Nigerian. We deliver comprehensive healthcare solutions through a trusted network of diocesan, private, and accredited providers nationwide.', 'category' => 'General', 'sort_order' => 1],
            ['question' => 'What makes Salus Trust different from other HMOs?', 'answer' => 'Salus Trust is rooted in Catholic social teaching and upholds the dignity and sanctity of every human life. Our approach to healthcare is holistic — addressing physical, emotional, and social well-being. We partner with faith-based and diocesan hospitals alongside private providers, ensuring ethical medical practices and patient-centred care that goes beyond treatment to encompass prevention and recovery.', 'category' => 'General', 'sort_order' => 2],
            ['question' => 'Is Salus Trust only for Catholics?', 'answer' => 'No. While Salus Trust is rooted in Catholic values, our healthcare services are available to all Nigerians regardless of religion, ethnicity, or background. We believe healthcare is a fundamental right for everyone.', 'category' => 'General', 'sort_order' => 3],
            ['question' => 'Where does Salus Trust operate?', 'answer' => 'Salus Trust operates nationwide across Nigeria. Through our expanding network of diocesan, private, and accredited healthcare providers, we serve both urban centres and underserved communities — ensuring that no individual is left behind due to geography.', 'category' => 'General', 'sort_order' => 4],

            // Plans & Enrolment
            ['question' => 'What types of plans does Salus Trust offer?', 'answer' => 'We offer three categories of plans: Individual & Family Plans (for personal and family coverage), Student Health Plans (for students in educational institutions), and Corporate Plans (for organisations and businesses). Each category features multiple tiers with increasing levels of benefits.', 'category' => 'Plans & Enrolment', 'sort_order' => 1],
            ['question' => 'How do I enrol in a Salus Trust plan?', 'answer' => 'You can enrol by contacting our team via phone, email, or the contact form on our website. Our enrolment team will guide you through the process, help you select the right plan, and complete your registration. You will receive your Salus Trust member ID once your enrolment is confirmed.', 'category' => 'Plans & Enrolment', 'sort_order' => 2],
            ['question' => 'Can I add family members to my plan?', 'answer' => 'Yes. Individual plan holders can add their spouse and dependants at discounted household rates. Our Individual & Family Plans offer options for up to 6 persons per household at competitive pricing.', 'category' => 'Plans & Enrolment', 'sort_order' => 3],
            ['question' => 'Can I upgrade or change my plan?', 'answer' => 'Yes. You can upgrade your plan at any time during your coverage period. Downgrades are typically processed at renewal. Contact your account manager or our customer support team to discuss your options.', 'category' => 'Plans & Enrolment', 'sort_order' => 4],
            ['question' => 'How does the Student Health Plan work?', 'answer' => 'Our Student Health Plan is designed for students in educational institutions. It covers general consultations, dental and eye care, surgery, emergency care, and more. Schools can choose between the Green Plus Medium Plan (₦15,000/student/year) and the Green Plus Premium Plan (₦18,000/student/year). Contact our team for enrolment.', 'category' => 'Plans & Enrolment', 'sort_order' => 5],

            // Coverage & Benefits
            ['question' => 'What does a typical Salus Trust plan cover?', 'answer' => 'Depending on the plan tier, coverage may include general outpatient consultations, laboratory investigations, prescription medications, specialist consultations, maternity care, dental and optical services, emergency care, surgical procedures, mental health services, and annual health screenings. Each tier builds on the benefits of the one below it.', 'category' => 'Coverage & Benefits', 'sort_order' => 1],
            ['question' => 'Are pre-existing conditions covered?', 'answer' => 'Coverage for pre-existing conditions varies by plan and is subject to a waiting period. Our enrolment team will discuss your specific circumstances and advise on the best plan for your needs. We are committed to making healthcare accessible while maintaining the sustainability of our plans.', 'category' => 'Coverage & Benefits', 'sort_order' => 2],
            ['question' => 'How does emergency care work?', 'answer' => 'In an emergency, visit the nearest Salus Trust network hospital and present your member ID. Emergency care is covered up to the annual limit specified in your plan. If a network hospital is not accessible, visit the nearest facility and contact our 24/7 support line for authorisation.', 'category' => 'Coverage & Benefits', 'sort_order' => 3],
            ['question' => 'Is maternity care included?', 'answer' => 'Maternity care is included in Silver and Gold plans across all categories. Coverage includes antenatal care, delivery, and postnatal care. The Gold plan offers a comprehensive maternity package with additional benefits. Maternity care is subject to a waiting period for new enrollees.', 'category' => 'Coverage & Benefits', 'sort_order' => 4],

            // Provider Network
            ['question' => 'How do I find a Salus Trust network hospital?', 'answer' => 'You can contact our customer support team for a list of accredited hospitals in your area. We are also developing an online provider directory that will be available on our website soon. Our network includes diocesan hospitals, private clinics, and faith-based healthcare facilities across Nigeria.', 'category' => 'Provider Network', 'sort_order' => 1],
            ['question' => 'Can I use any hospital?', 'answer' => 'For planned care, you should use hospitals within the Salus Trust network to enjoy cashless treatment. In emergencies, you may visit any hospital and contact our 24/7 line for authorisation. Out-of-network claims may be subject to reimbursement policies.', 'category' => 'Provider Network', 'sort_order' => 2],
            ['question' => 'What types of hospitals are in the Salus Trust network?', 'answer' => 'Our network includes diocesan hospitals, private healthcare facilities, and accredited faith-based medical centres. All network providers meet our quality standards and share our commitment to ethical, patient-centred care.', 'category' => 'Provider Network', 'sort_order' => 3],
        ];

        foreach ($faqs as $faq) {
            Faq::create($faq);
        }
    }
}
