// FAQ Categories
const faqCategories = [
    {
        id: "admissions",
        name: "Admissions & Enrollment",
        icon: "🎓",
        description: "Application process, requirements, and enrollment information",
        subcategories: [
            { id: "application", name: "Application Process", questions: ["adm-1", "adm-2"] },
            { id: "requirements", name: "Requirements", questions: ["adm-3", "adm-4"] }
        ]
    },
    {
        id: "academics",
        name: "Academics & Registration",
        icon: "📚",
        description: "Course registration, academic policies, and degree requirements",
        subcategories: [
            { id: "registration", name: "Course Registration", questions: ["aca-1", "aca-2", "aca-3"] },
            { id: "policies", name: "Academic Policies", questions: ["aca-4", "aca-5"] }
        ]
    },
    {
        id: "student-life",
        name: "Student Life & Campus",
        icon: "🏫",
        description: "Housing, dining, activities, and campus facilities",
        subcategories: [
            { id: "housing", name: "Housing & Dining", questions: ["life-1", "life-2"] },
            { id: "activities", name: "Campus Activities", questions: ["life-3"] }
        ]
    },
    {
        id: "financial",
        name: "Financial Aid & Billing",
        icon: "💰",
        description: "Scholarships, financial aid, tuition, and payment options",
        subcategories: [
            { id: "aid", name: "Financial Aid", questions: ["fin-1", "fin-2"] },
            { id: "billing", name: "Billing & Payments", questions: ["fin-3", "fin-4"] }
        ]
    },
    {
        id: "technology",
        name: "Technology & IT Services",
        icon: "💻",
        description: "IT support, online services, and technology resources",
        subcategories: [
            { id: "support", name: "IT Support", questions: ["tech-1", "tech-2"] },
            { id: "services", name: "Online Services", questions: ["tech-3"] }
        ]
    },
    {
        id: "student-services",
        name: "Student Services",
        icon: "🛠️",
        description: "Health services, counseling, career support, and accessibility",
        subcategories: [
            { id: "health", name: "Health & Wellness", questions: ["serv-1", "serv-2"] },
            { id: "career", name: "Career Services", questions: ["serv-3"] }
        ]
    },
    {
        id: "library",
        name: "Library & Research",
        icon: "📖",
        description: "Library resources, research support, and study spaces",
        subcategories: [
            { id: "resources", name: "Library Resources", questions: ["lib-1", "lib-2"] },
            { id: "research", name: "Research Support", questions: ["lib-3"] }
        ]
    },
    {
        id: "graduation",
        name: "Graduation & Alumni",
        icon: "🎓",
        description: "Graduation requirements, commencement, and alumni services",
        subcategories: [
            { id: "requirements", name: "Graduation Requirements", questions: ["grad-1", "grad-2"] },
            { id: "alumni", name: "Alumni Services", questions: ["grad-3"] }
        ]
    }
];

// Popular Topics
const popularTopics = [
    {
        id: "admissions",
        title: "Admissions & Enrollment",
        description: "Learn about the application process, requirements, and how to enroll at our university.",
        icon: "🎓"
    },
    {
        id: "academics",
        title: "Course Registration",
        description: "Find out how to register for classes, drop courses, and manage your academic schedule.",
        icon: "📚"
    },
    {
        id: "financial",
        title: "Financial Aid & Scholarships",
        description: "Discover financial aid options, scholarships, and how to manage tuition payments.",
        icon: "💰"
    }
];

// FAQ Data
const faqData = [
    // Admissions
    {
        id: "adm-1",
        question: "How do I apply for admission?",
        answer: "You can apply online through our university portal at apply.university.edu. Complete the application form, submit required documents (transcripts, test scores, letters of recommendation), and pay the application fee. Applications for fall semester are due March 1st, and spring semester applications are due November 1st.",
        category: "admissions",
        keywords: ["apply", "admission", "application", "portal", "deadline"],
        isPopular: true
    },
    {
        id: "adm-2",
        question: "What are the admission requirements?",
        answer: "Undergraduate applicants need a high school diploma with minimum 3.0 GPA, SAT/ACT scores, two letters of recommendation, and a personal statement. Graduate applicants need a bachelor's degree, GRE/GMAT scores (if required by program), transcripts, and statement of purpose. International students must also provide TOEFL/IELTS scores.",
        category: "admissions",
        keywords: ["requirements", "GPA", "SAT", "ACT", "GRE", "GMAT", "TOEFL", "international"],
        isPopular: true
    },
    {
        id: "adm-3",
        question: "When will I hear back about my application?",
        answer: "Admission decisions are typically released 6-8 weeks after the application deadline. You can check your application status through the student portal. Early decision applicants will hear back by December 15th, and regular admission decisions are released by April 1st.",
        category: "admissions",
        keywords: ["decision", "timeline", "status", "portal", "early decision"]
    },
    {
        id: "adm-4",
        question: "Can I defer my admission?",
        answer: "Yes, you can request to defer your admission for up to one year. Submit a deferral request through the student portal along with your deposit. Deferral requests must be submitted by May 1st for fall admission or December 1st for spring admission.",
        category: "admissions",
        keywords: ["defer", "deferral", "gap year", "postpone"]
    },

    // Academics
    {
        id: "aca-1",
        question: "How do I register for classes?",
        answer: "Log into the Student Information System (SIS) during your designated registration period. Search for courses by subject, instructor, or time. Add courses to your cart and enroll. Make sure you meet all prerequisites and have advisor approval if required. Registration opens based on credit hours completed.",
        category: "academics",
        keywords: ["register", "classes", "SIS", "enrollment", "prerequisites", "advisor"],
        isPopular: true
    },
    {
        id: "aca-2",
        question: "What is the add/drop deadline?",
        answer: "You can add classes during the first week of the semester. The drop deadline is the end of the fourth week for full semester courses. Courses dropped by the deadline won't appear on your transcript. After the deadline, you can withdraw with a 'W' grade until the 10th week.",
        category: "academics",
        keywords: ["add", "drop", "deadline", "withdraw", "transcript"]
    },
    {
        id: "aca-3",
        question: "How do I change my major?",
        answer: "Schedule an appointment with an academic advisor in your current department and intended major. Complete the 'Change of Major' form available on the Registrar's website. Some competitive programs may require additional applications or have GPA requirements.",
        category: "academics",
        keywords: ["change major", "advisor", "registrar", "competitive programs"]
    },
    {
        id: "aca-4",
        question: "What is the minimum GPA requirement?",
        answer: "Students must maintain a minimum cumulative GPA of 2.0 for undergraduate programs and 3.0 for graduate programs. Students below these thresholds will be placed on academic probation and must meet with an advisor to develop an improvement plan.",
        category: "academics",
        keywords: ["GPA", "academic probation", "minimum", "advisor"]
    },
    {
        id: "aca-5",
        question: "How do I request transcripts?",
        answer: "Official transcripts can be ordered through the National Student Clearinghouse or the Registrar's office. There's a $10 fee per transcript. Allow 3-5 business days for processing. Unofficial transcripts are available immediately through the student portal.",
        category: "academics",
        keywords: ["transcripts", "official", "registrar", "clearinghouse", "fee"]
    },

    // Student Life
    {
        id: "life-1",
        question: "How do I apply for campus housing?",
        answer: "Housing applications open in February for the following academic year. Apply through the Housing Portal and submit your deposit. First-year students are guaranteed housing if they apply by the deadline. Choose from residence halls, suites, or apartment-style housing.",
        category: "student-life",
        keywords: ["housing", "dorms", "residence halls", "application", "deposit"],
        isPopular: true
    },
    {
        id: "life-2",
        question: "What dining options are available?",
        answer: "We have 3 main dining halls, 8 cafes, 2 food courts, and various food trucks around campus. Meal plans are required for residence hall students. We accommodate dietary restrictions including vegetarian, vegan, gluten-free, and kosher options.",
        category: "student-life",
        keywords: ["dining", "food", "meal plans", "dietary restrictions", "cafes"]
    },
    {
        id: "life-3",
        question: "How do I join clubs and organizations?",
        answer: "We have over 300 student organizations. Visit the Student Activities website for a complete list. Attend the Activities Fair during the first week of each semester to meet representatives. You can also start your own organization by contacting Student Activities.",
        category: "student-life",
        keywords: ["clubs", "organizations", "activities fair", "student activities"]
    },

    // Financial
    {
        id: "fin-1",
        question: "How do I apply for financial aid?",
        answer: "Complete the FAFSA (Free Application for Federal Student Aid) at fafsa.gov using our school code 123456. Submit by March 1st for priority consideration. You may also need to complete the CSS Profile for institutional aid. Check your financial aid status through the student portal.",
        category: "financial",
        keywords: ["FAFSA", "financial aid", "CSS Profile", "school code", "deadline"],
        isPopular: true
    },
    {
        id: "fin-2",
        question: "What scholarships are available?",
        answer: "We offer merit-based scholarships, need-based grants, and departmental scholarships. Visit our Scholarship Office website for a comprehensive list. Many scholarships have automatic renewal if you maintain required GPA and credit hours. External scholarship databases are also available.",
        category: "financial",
        keywords: ["scholarships", "merit", "need-based", "grants", "renewal", "external"]
    },
    {
        id: "fin-3",
        question: "How do I pay my tuition bill?",
        answer: "Tuition bills are available through the Student Accounts portal. Payment is due before the start of each semester. You can pay online via bank transfer or credit card, by mail, or in person at the Student Accounts office. Payment plans are also available.",
        category: "financial",
        keywords: ["tuition", "bill", "payment", "student accounts", "payment plan"]
    },
    {
        id: "fin-4",
        question: "Can I set up a payment plan?",
        answer: "Yes, we offer monthly payment plans through our Student Accounts office. There's a $50 enrollment fee per semester. Payment plans must be set up before the semester begins. Contact Student Accounts at (555) 123-4567 for more information.",
        category: "financial",
        keywords: ["payment plan", "monthly", "enrollment fee", "student accounts"]
    },

    // Technology
    {
        id: "tech-1",
        question: "How do I get IT support?",
        answer: "Contact the IT Help Desk at (555) 123-TECH or visit the Tech Support Center in the library. For password resets, software issues, or hardware problems, you can also submit a ticket online at helpdesk.university.edu. Support is available 24/7 during the academic year.",
        category: "technology",
        keywords: ["IT support", "help desk", "password", "software", "hardware", "ticket"],
        isPopular: true
    },
    {
        id: "tech-2",
        question: "How do I connect to campus WiFi?",
        answer: "Connect to the 'University-WiFi' network using your student ID and password. For personal devices, use 'University-Secure' which requires one-time setup. Guest WiFi is available through 'University-Guest'. Contact IT if you experience connection issues.",
        category: "technology",
        keywords: ["WiFi", "wireless", "network", "student ID", "guest", "connection"]
    },
    {
        id: "tech-3",
        question: "How do I access online course materials?",
        answer: "Course materials are available through our Learning Management System (LMS) at lms.university.edu. Log in with your student credentials. You can access course content, submit assignments, take quizzes, and communicate with instructors and classmates.",
        category: "technology",
        keywords: ["LMS", "online courses", "assignments", "course materials", "learning management"]
    },

    // Student Services
    {
        id: "serv-1",
        question: "What health services are available?",
        answer: "The Student Health Center provides medical care, mental health counseling, wellness programs, and health insurance. Services include routine check-ups, immunizations, emergency care, and prescription services. Hours: Monday-Friday 8am-5pm. After-hours care available.",
        category: "student-services",
        keywords: ["health services", "medical", "counseling", "wellness", "immunizations", "insurance"]
    },
    {
        id: "serv-2",
        question: "How do I schedule a counseling appointment?",
        answer: "Contact the Counseling Center at (555) 123-CARE or visit their website to schedule an appointment. They offer individual counseling, group therapy, crisis intervention, and wellness workshops. Services are free and confidential for all enrolled students.",
        category: "student-services",
        keywords: ["counseling", "therapy", "mental health", "crisis", "wellness", "confidential"]
    },
    {
        id: "serv-3",
        question: "How can Career Services help me?",
        answer: "Career Services offers resume reviews, interview preparation, job search assistance, career fairs, and networking events. They also provide career assessments and help with internship placements. Schedule appointments online or call (555) 123-JOBS.",
        category: "student-services",
        keywords: ["career services", "resume", "interview", "job search", "internships", "networking"]
    },

    // Library
    {
        id: "lib-1",
        question: "What are the library hours?",
        answer: "Main Library: Monday-Thursday 7am-12am, Friday 7am-8pm, Saturday 9am-8pm, Sunday 10am-12am. Science Library: Monday-Friday 8am-10pm, Saturday-Sunday 10am-6pm. Hours may vary during finals week, holidays, and summer sessions.",
        category: "library",
        keywords: ["library hours", "main library", "science library", "finals", "holidays"]
    },
    {
        id: "lib-2",
        question: "How do I borrow books and materials?",
        answer: "Use your student ID card to check out books, DVDs, and other materials. Most books have a 3-week loan period with renewal options. Reserve materials and course readings are available at the circulation desk. Overdue fines apply for late returns.",
        category: "library",
        keywords: ["borrow", "books", "student ID", "circulation", "reserves", "overdue fines"]
    },
    {
        id: "lib-3",
        question: "How do I access research databases?",
        answer: "Research databases are available through the library website. On campus, access is automatic. Off-campus, log in with your student credentials. Librarians offer research assistance and instruction on using databases effectively. Schedule a research consultation if needed.",
        category: "library",
        keywords: ["databases", "research", "off-campus", "librarians", "consultation", "instruction"]
    },

    // Graduation
    {
        id: "grad-1",
        question: "How do I apply for graduation?",
        answer: "Submit your graduation application through the student portal by the deadline: October 1st for December graduation, February 1st for May graduation, or June 1st for August graduation. There's a $75 graduation fee. Your advisor will review your degree requirements.",
        category: "graduation",
        keywords: ["graduation application", "deadline", "graduation fee", "advisor", "degree requirements"]
    },
    {
        id: "grad-2",
        question: "What are the graduation requirements?",
        answer: "Complete all required courses for your major and general education requirements. Maintain minimum GPA requirements (usually 2.0 for undergraduate, 3.0 for graduate). Complete minimum credit hours (typically 120 for bachelor's, 30-60 for master's). Fulfill residency requirements.",
        category: "graduation",
        keywords: ["graduation requirements", "major", "general education", "GPA", "credit hours", "residency"]
    },
    {
        id: "grad-3",
        question: "How do I stay connected as an alumni?",
        answer: "Join the Alumni Association to receive newsletters, attend events, and access networking opportunities. Update your contact information through the alumni portal. Alumni receive benefits including library access, career services, and discounts on continuing education.",
        category: "graduation",
        keywords: ["alumni", "alumni association", "networking", "benefits", "continuing education"]
    }
];