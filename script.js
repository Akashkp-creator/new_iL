const productData = {
  interview: {
    title: "Interview Automation Platform",
    items: [
      ["High-Volume Hiring Automation", "Automate screening and initial interview rounds for bulk hiring such as freshers, BPO, and sales roles.", ["Reduce recruiter workload", "Improve time-to-hire", "Standardize early screening"]],
      ["AI-Powered Candidate Screening", "Use intelligent screening questions, video interviews, and scoring mechanisms to shortlist top candidates quickly.", ["Objective scoring", "Video-based evaluation", "Fast candidate comparison"]],
      ["Structured Technical Assessments", "Conduct role-based technical interviews with coding tests, case studies, and domain questionnaires.", ["Coding tests", "Case-study workflows", "Domain-specific question banks"]],
      ["Pre-Recorded Video Interviews", "Allow candidates to record answers at their convenience while hiring teams review them anytime.", ["Fewer scheduling conflicts", "Asynchronous review", "Reusable recordings"]],
      ["Standardized Interview Process", "Ensure consistency with predefined question banks, scoring rubrics, and automated evaluation criteria.", ["Consistent evaluation", "Rubric-based scoring", "Reduced bias"]],
      ["Campus Recruitment Automation", "Streamline campus hiring by running online assessments and automated interviews for large student pools.", ["Multi-college drives", "Large-scale assessments", "Faster student shortlisting"]],
      ["Remote Hiring Enablement", "Facilitate end-to-end virtual hiring so companies can hire talent globally without physical interviews.", ["Virtual interviews", "Global access", "Remote hiring workflows"]],
      ["Candidate Experience Enhancement", "Provide a flexible interview experience with self-scheduling, instant feedback, and transparent communication.", ["Self-scheduling", "Instant feedback", "Clear communication"]],
      ["Agency Shortlisting", "Help recruitment agencies screen and present only qualified candidates to clients using automated interviews.", ["Faster shortlists", "AI-based scoring", "Client-ready profiles"]],
      ["Talent Pool Ranking", "Assess, rank, and maintain ready-to-deploy talent pools for job consultants and staffing firms.", ["Skill validation", "Candidate ranking", "AI-driven matching"]],
    ],
  },
  lms: {
    title: "LMS and Assessment Platform",
    items: [
      ["Digital Classroom Management", "Deliver courses, upload study materials, conduct live sessions, and manage progress from one LMS.", ["Centralized learning", "Live sessions", "Progress tracking"]],
      ["Online Examinations", "Conduct secure exams with MCQs, descriptive questions, and instant auto-evaluation.", ["Secure tests", "Auto-evaluation", "Reduced manual effort"]],
      ["Student Performance Analytics", "Track individual and class performance, identify weak areas, and provide targeted improvement plans.", ["Performance dashboards", "Weak-area insights", "Improvement plans"]],
      ["Competitive Exam Preparation", "Create mock tests, practice quizzes, and timed assessments for entrance and competitive exams.", ["Mock tests", "Practice quizzes", "Timed assessments"]],
      ["Assignment Management", "Assign, collect, evaluate, and provide feedback on assignments digitally.", ["Digital submissions", "Transparent evaluation", "Timely feedback"]],
      ["Personalized Learning Paths", "Design customized learning journeys based on performance, skill level, and career goals.", ["Adaptive paths", "Skill-level mapping", "Career-oriented learning"]],
      ["Corporate Onboarding", "Streamline employee onboarding with structured modules, assessments, and progress tracking.", ["Induction training", "Module tracking", "New-hire readiness"]],
      ["Compliance Training", "Deliver mandatory training with periodic assessments and audit-ready reports.", ["Policy training", "Assessment cycles", "Audit reports"]],
      ["Upskilling Programs", "Provide continuous learning through curated courses and certification programs.", ["Skill development", "Certifications", "Leadership training"]],
      ["Pre-Hiring Assessments", "Screen candidates using aptitude, technical, and behavioral evaluations before hiring.", ["Aptitude tests", "Technical assessments", "Behavioral evaluation"]],
    ],
  },
  email: {
    title: "Email Hosting Services",
    items: [
      ["Secure Protocol Support", "IMAP, POP3, SMTP, and webmail support with SSL/TLS encryption.", ["Use standard clients", "Works across devices", "Encrypted transfer"]],
      ["Independent Email Archival", "Save an independent copy of incoming and outgoing mail in a separate archive area.", ["Refer to old email", "Restore lost mailboxes", "Monitor activity"]],
      ["Cloud Email With In-Office Archival", "Use flexible architecture to retain archives for many years on low-cost office hardware.", ["Long-term retention", "Local archival option", "Lower storage cost"]],
      ["Productivity Controls", "Use filters, forwards, and vacation messages to improve user convenience.", ["Mail filters", "Forwarding rules", "Vacation messages"]],
      ["Security Controls", "Protect users with strong spam filtering and warning messages for external domains.", ["Spam protection", "Fraud prevention", "User security"]],
      ["Authentication Standards", "Support DKIM, DMARC, and SPF to assure recipients that messages are genuine.", ["DKIM", "DMARC", "SPF"]],
      ["Policy Support", "Control outgoing mails and attachments to prevent information leakage.", ["Outgoing mail policies", "Attachment restrictions", "Information protection"]],
      ["Flexible Plans and Support", "Choose space-based plans and receive support by email, telephone, and chat.", ["Pay for what you need", "Reduce cost", "Convenient support"]],
      ["Deployment Flexibility", "Can also be implemented on-premise or on customer hardware in an Internet Data Center.", ["On-premise option", "Customer hardware option", "IDC-ready deployment"]],
    ],
  },
};

const serviceData = {
  recruitment: {
    title: "Recruitment and Staffing",
    items: [
      ["IT Project-Based Hiring", "Rapidly hire developers, DevOps, QA, cloud engineers, and application specialists for IT projects.", ["Product launches", "Migrations", "Contract-to-hire options"]],
      ["Manufacturing Bulk Hiring", "Support mass recruitment for shop floor workers, supervisors, and engineers.", ["Fast turnaround", "Job-ready candidates", "Labour-law compliance"]],
      ["Automobile Workforce Staffing", "Provide certified technicians, assembly line workers, and quality inspectors.", ["Industry-trained workforce", "Reduced downtime", "Temporary and permanent staffing"]],
      ["Healthcare Recruitment", "Hire doctors, nurses, lab technicians, and hospital administrators efficiently.", ["Verified credentials", "Emergency staffing", "Healthcare compliance"]],
      ["Hospitality Seasonal Staffing", "Onboard chefs, housekeeping, front desk, and event staff during peak seasons.", ["Flexible staffing", "Trained personnel", "Reduced hiring overhead"]],
      ["Real Estate Sales Hiring", "Recruit sales executives, CRM professionals, and channel managers for real estate firms.", ["Local market knowledge", "High-conversion sales talent", "Scalable project hiring"]],
      ["Leadership Hiring", "Identify and onboard CXOs, Directors, and senior management professionals.", ["Confidential headhunting", "Industry-specific leaders", "Strategic business growth"]],
      ["Contract Staffing and Payroll", "Manage temporary workforce hiring and payroll processing across industries.", ["End-to-end HR management", "PF and ESI compliance", "Lower admin burden"]],
      ["Campus and Fresher Hiring", "Help organizations hire graduates and entry-level talent through campus drives.", ["Pre-assessed candidates", "Training-ready workforce", "Cost-effective scale"]],
      ["Recruitment Process Outsourcing", "Own the end-to-end recruitment lifecycle for enterprises.", ["Sourcing and screening", "Interviews and onboarding", "Dedicated recruitment team"]],
    ],
  },
  transformation: {
    title: "Digital Transformation",
    items: [
      ["Legacy System Modernization", "Transform outdated applications into cloud-native, scalable platforms.", ["AWS, Azure, or GCP migration", "Microservices and APIs", "Improved security"]],
      ["Smart Factory Implementation", "Digitize factory operations using IoT, automation, and real-time analytics.", ["Predictive maintenance", "Production dashboards", "Reduced downtime"]],
      ["Connected Vehicle Solutions", "Enable real-time vehicle tracking, diagnostics, and driver analytics.", ["Fleet management", "Safety insights", "Better customer experience"]],
      ["Healthcare Patient Experience", "Build integrated healthcare ecosystems for patients and providers.", ["Online appointments", "EHR integration", "Mobile health apps"]],
      ["Hospitality Digitization", "Improve guest journeys with contactless and personalized digital experiences.", ["Mobile check-in", "Smart rooms", "AI engagement"]],
      ["Real Estate Virtual Sales", "Transform property sales with virtual tours and digital booking platforms.", ["3D walkthroughs", "CRM lead management", "Online booking and payments"]],
      ["Enterprise Workflow Automation", "Automate repetitive processes using RPA and AI.", ["HR automation", "Finance automation", "Procurement automation"]],
      ["Business Intelligence", "Use data for real-time decision-making and forecasting.", ["Interactive dashboards", "Predictive analytics", "KPI tracking"]],
      ["Cloud and DevOps Enablement", "Adopt cloud infrastructure and DevOps practices for faster delivery.", ["CI/CD pipelines", "Infrastructure as Code", "Cost-optimized environments"]],
      ["Cybersecurity Transformation", "Strengthen digital infrastructure with advanced security frameworks.", ["Threat detection", "Data privacy compliance", "Security audits"]],
    ],
  },
  analytics: {
    title: "AI and Data Analytics",
    items: [
      ["Predictive Maintenance", "Use AI models to predict machine failures before they occur.", ["Reduce downtime", "Extend equipment life", "Optimize maintenance"]],
      ["Customer Behaviour Analytics", "Analyze interactions and preferences to deliver personalized experiences.", ["Recommendation engines", "Segmentation", "Higher retention"]],
      ["Demand Forecasting", "Use historical and real-time data to forecast demand accurately.", ["Reduce shortages", "Improve supply chain", "Data-driven procurement"]],
      ["AI Chatbots", "Deploy intelligent assistants for 24/7 customer support and engagement.", ["Instant answers", "Lead qualification", "Lower support costs"]],
      ["Fraud and Risk Analytics", "Identify suspicious activity using machine learning algorithms.", ["Real-time detection", "Risk scoring", "Secure transactions"]],
      ["Clinical Decision Support", "Use AI to assist doctors with early disease detection and treatment planning.", ["Medical image analysis", "Predictive health insights", "Improved outcomes"]],
      ["Smart Pricing", "Apply AI-driven dynamic pricing for hospitality and real estate.", ["Revenue optimization", "Competitor analysis", "Real-time price updates"]],
      ["Sales Forecasting", "Predict sales trends and prioritize high-quality leads.", ["Conversion improvement", "Better sales planning", "Automated lead ranking"]],
      ["Computer Vision Inspection", "Detect product defects with AI-powered image recognition.", ["Real-time detection", "Less manual inspection", "Better product quality"]],
      ["Workforce Analytics", "Analyze employee performance and operational efficiency.", ["Attrition prediction", "Resource allocation", "Data-driven HR decisions"]],
    ],
  },
  infrastructure: {
    title: "IT Infrastructure Management",
    items: [
      ["24/7 Infrastructure Monitoring", "Ensure continuous uptime with real-time monitoring of servers, networks, and applications.", ["Proactive resolution", "Reduced downtime", "Round-the-clock NOC support"]],
      ["Cloud Infrastructure Management", "Manage and optimize cloud environments across AWS, Azure, or GCP.", ["Auto-scaling", "Cost optimization", "Disaster readiness"]],
      ["Data Center Management", "Handle data center operations, maintenance, and upgrades.", ["Performance tuning", "Energy efficiency", "Hardware lifecycle management"]],
      ["Network Setup and Management", "Design, implement, and maintain secure, scalable network architectures.", ["LAN and WAN setup", "Firewall and VPN", "High-speed uptime"]],
      ["Disaster Recovery Planning", "Protect critical systems with backup and disaster recovery strategies.", ["Automated backups", "Failover systems", "Minimal data loss"]],
      ["Endpoint Management", "Manage and secure laptops, desktops, and mobile devices.", ["Remote patching", "Antivirus protection", "Device lifecycle management"]],
      ["IT Helpdesk Support", "Provide centralized support for employees and operations.", ["Ticketing systems", "SLA resolution", "Remote and on-site support"]],
      ["Infrastructure Automation", "Automate provisioning and deployments for technology teams.", ["Infrastructure as Code", "CI/CD integration", "Faster deployments"]],
      ["Security Infrastructure", "Strengthen systems with security monitoring and advanced frameworks.", ["SIEM monitoring", "Incident response", "Compliance support"]],
      ["Hybrid IT Management", "Manage on-premise, cloud, and edge infrastructure as one operating environment.", ["Unified monitoring", "Workload optimization", "Flexible scale"]],
    ],
  },
};

const jobData = {
  "digital-marketing": { title: "Digital Marketing / Performance Marketing Executive", meta: "Marketing Department | Remote / On-site", description: "<p>We are looking for a data-driven Digital Marketing Executive to join our team. You will be responsible for managing paid campaigns across various platforms and optimizing performance to meet business goals.</p><h4>Responsibilities:</h4><ul><li>Plan and execute all digital marketing, including SEO/SEM, marketing database, email, social media and display advertising campaigns.</li><li>Measure and report performance of all digital marketing campaigns.</li><li>Identify trends and insights, and optimize spend and performance based on the insights.</li><li>Collaborate with internal teams to create landing pages and optimize user experience.</li></ul><h4>Requirements:</h4><ul><li>Proven working experience in digital marketing.</li><li>Demonstrable experience leading and managing SEO/SEM, email, social media and/or display advertising campaigns.</li><li>Experience in optimizing Google Adwords campaigns.</li></ul>" },
  "hr-executive": { title: "HR Executive", meta: "Human Resources | Bangalore", description: "<p>We are seeking a dedicated HR Executive to manage our recruitment process, employee relations, and administrative tasks. You will play a key role in building a high-performing team.</p><h4>Responsibilities:</h4><ul><li>Handle end-to-end recruitment process from sourcing to onboarding.</li><li>Maintain employee records and manage HR documentation.</li><li>Assist in payroll processing and benefits administration.</li><li>Organize employee engagement activities and foster a positive work environment.</li></ul><h4>Requirements:</h4><ul><li>Bachelor's degree in Human Resources or related field.</li><li>Excellent communication and interpersonal skills.</li><li>Knowledge of labor laws and HR best practices.</li></ul>" },
  "content-creator": { title: "Content Creators", meta: "Creative Team | Flexible", detailTitle: "Content Creator", description: "<p>Join our creative team as a Content Creator. You will produce engaging multimedia content that resonates with our audience and elevates our brand presence.</p><h4>Responsibilities:</h4><ul><li>Create high-quality written, visual, and video content for social media and website.</li><li>Develop content strategies aligned with marketing goals.</li><li>Stay updated on digital trends and creative tools.</li><li>Collaborate with marketing and design teams on campaigns.</li></ul><h4>Requirements:</h4><ul><li>Strong portfolio of creative content (Writing, Graphic Design, or Video).</li><li>Proficiency in tools like Adobe Creative Suite, Canva, or similar.</li><li>Excellent storytelling and creative thinking skills.</li></ul>" },
  "software-engineer": { title: "Software Engineer", meta: "Engineering | Hyderabad / Bangalore", description: "<p>We are looking for talented Software Engineers to build and maintain our innovative technology platforms. You will work on cutting-edge products like our Interview Automation and LMS platforms.</p><h4>Responsibilities:</h4><ul><li>Develop high-quality, scalable, and maintainable code.</li><li>Collaborate with cross-functional teams to define and ship new features.</li><li>Troubleshoot and debug applications.</li><li>Participate in code reviews and architectural discussions.</li></ul><h4>Requirements:</h4><ul><li>Strong proficiency in JavaScript (Node.js, React), Python, or Java.</li><li>Experience with cloud platforms (AWS, Azure) and databases (SQL/NoSQL).</li><li>Problem-solving mindset and passion for technology.</li></ul>" },
  "it-engineer": { title: "IT Engineer / IT Support", meta: "Infrastructure | USA / India", description: "<p>Ensuring our IT infrastructure is robust and secure is critical. We need an IT Engineer to manage our systems and provide technical support to our global team.</p><h4>Responsibilities:</h4><ul><li>Manage and monitor IT infrastructure, including servers, networks, and systems.</li><li>Provide technical support and troubleshooting for hardware and software issues.</li><li>Implement security measures and ensure data protection.</li><li>Collaborate with teams on IT projects and migrations.</li></ul><h4>Requirements:</h4><ul><li>Bachelor's degree in Computer Science, IT or related field.</li><li>Experience with network administration and cloud infrastructure.</li><li>Strong troubleshooting and communication skills.</li></ul>" },
  "sales-engineer": { title: "Sales Engineer", meta: "Sales | Hyderabad", description: "<p>As a Sales Engineer, you will bridge the gap between technical products and client needs. You will demonstrate the value of our platforms to potential customers.</p><h4>Responsibilities:</h4><ul><li>Conduct product demonstrations and technical presentations.</li><li>Understand customer requirements and propose technical solutions.</li><li>Support the sales team with technical expertise during the sales cycle.</li><li>Stay updated on product features and market trends.</li></ul><h4>Requirements:</h4><ul><li>Strong technical background with excellent communication skills.</li><li>Ability to explain complex technical concepts to non-technical audiences.</li><li>Previous experience in technical sales or pre-sales is a plus.</li></ul>" },
  "tele-sales": { title: "Tele Sales Engineer", meta: "Sales | Remote", description: "<p>We are looking for an energetic Tele Sales Engineer to drive growth through proactive outreach and client engagement. You will identify and nurture leads for our technology solutions.</p><h4>Responsibilities:</h4><ul><li>Conduct outbound calls to potential clients to introduce our services and products.</li><li>Identify client needs and qualify leads for the sales team.</li><li>Maintain a database of leads and follow up on inquiries.</li><li>Achieve monthly targets for lead generation and outreach.</li></ul><h4>Requirements:</h4><ul><li>Proven experience in tele-sales or customer service.</li><li>Excellent verbal communication and persuasion skills.</li><li>Resilience and a result-oriented mindset.</li></ul>" },
};

const page = document.body.dataset.page;
const jobKeys = Object.keys(jobData);
let currentJobIndex = 0;

const detailIconPool = [
  "bi-stars",
  "bi-lightning-charge",
  "bi-shield-check",
  "bi-bar-chart-line",
  "bi-diagram-3",
  "bi-cloud-check",
  "bi-person-check",
  "bi-graph-up-arrow",
  "bi-cpu",
  "bi-rocket-takeoff",
];

function cardHtml(item, index) {
  const [title, text, points] = item;
  const icon = detailIconPool[index % detailIconPool.length];
  const number = String(index + 1).padStart(2, "0");
  return `<div class="col-md-6 col-xl-4">
    <article class="detail-card reveal" style="--card-index: ${index};">
      <div class="detail-card-top">
        <span class="detail-icon"><i class="bi ${icon}"></i></span>
        <span class="detail-number">${number}</span>
      </div>
      <h3>${title}</h3>
      <p>${text}</p>
      <ul>${points.map((point) => `<li>${point}</li>`).join("")}</ul>
    </article>
  </div>`;
}

function renderDetailPage(type) {
  const data = type === "products" ? productData : serviceData;
  const defaultKey = type === "products" ? "interview" : "analytics";
  const paramName = type === "products" ? "product" : "service";
  const iconMap = { interview: "bi-robot", lms: "bi-mortarboard", email: "bi-envelope-at", recruitment: "bi-person-workspace", transformation: "bi-arrow-repeat", analytics: "bi-brain", infrastructure: "bi-hdd-network" };
  const params = new URLSearchParams(window.location.search);
  let key = data[params.get(paramName)] ? params.get(paramName) : defaultKey;
  const tabs = document.getElementById(type === "products" ? "productTabs" : "serviceTabs");

  function paint(nextKey) {
    key = nextKey;
    const category = data[key];
    document.getElementById("detailTitle").textContent = category.title;
    document.getElementById("detailGrid").innerHTML = category.items.map(cardHtml).join("");
    tabs.querySelectorAll("button").forEach((button) => button.classList.toggle("active", button.dataset.key === key));
    const url = new URL(window.location.href);
    url.searchParams.set(paramName, key);
    window.history.replaceState({}, "", url);
    observeReveals();
  }

  tabs.innerHTML = Object.entries(data).map(([dataKey, category]) => `<button class="tab-btn" type="button" data-key="${dataKey}"><i class="bi ${iconMap[dataKey]}"></i>${category.title}</button>`).join("");
  tabs.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button) paint(button.dataset.key);
  });
  paint(key);
}

function renderJobs() {
  const list = document.getElementById("jobListView");
  if (!list) return;
  list.innerHTML = jobKeys.map((key) => {
    const job = jobData[key];
    return `<article class="career-item reveal" role="button" tabindex="0" data-job="${key}"><div><h4>${job.title}</h4><p>${job.meta}</p></div><span>View Details <i class="bi bi-arrow-right"></i></span></article>`;
  }).join("");
  list.addEventListener("click", (event) => {
    const item = event.target.closest(".career-item");
    if (item) showJobDetail(item.dataset.job);
  });
  list.addEventListener("keydown", (event) => {
    if (event.key === "Enter") showJobDetail(event.target.dataset.job);
  });
}

function showJobDetail(jobId) {
  currentJobIndex = jobKeys.indexOf(jobId);
  updateDetailView();
  document.getElementById("jobListView").classList.add("d-none");
  document.getElementById("jobDetailView").classList.remove("d-none");
  document.getElementById("careers").scrollIntoView({ behavior: "smooth" });
}

function hideJobDetail() {
  document.getElementById("jobDetailView").classList.add("d-none");
  document.getElementById("jobListView").classList.remove("d-none");
}

function updateDetailView() {
  const job = jobData[jobKeys[currentJobIndex]];
  document.getElementById("detailTitle").textContent = job.detailTitle || job.title;
  document.getElementById("detailBody").innerHTML = job.description;
  document.getElementById("prevJob").disabled = currentJobIndex === 0;
  document.getElementById("nextJob").disabled = currentJobIndex === jobKeys.length - 1;
}

function navigateJob(direction) {
  const next = currentJobIndex + direction;
  if (next >= 0 && next < jobKeys.length) {
    currentJobIndex = next;
    updateDetailView();
  }
}

function setupContactForm() {
  const form = document.forms["submit-to-google-sheet"];
  if (!form) return;
  const notification = document.getElementById("notification");
  const submitBtn = document.querySelector(".btn-submit");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    try {
      await fetch("https://script.google.com/macros/s/AKfycbzqIFXu2z0DMiMgnF615kAClXhymxTAfNZi6y0RKyRHFMMM5x8o24c5JB3VCQgJ_VtaRg/exec", { method: "POST", body: new FormData(form) });
      showNotification(notification, "Details submitted successfully!", "success");
      form.reset();
    } catch (error) {
      showNotification(notification, "Something went wrong!", "error");
      console.error(error);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    }
  });
}

function showNotification(element, message, type) {
  element.textContent = message;
  element.className = `show ${type}`;
  setTimeout(() => {
    element.className = "";
  }, 4000);
}

function observeReveals() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
}

document.addEventListener("DOMContentLoaded", () => {
  if (page === "home") {
    renderJobs();
    setupContactForm();
  }
  if (page === "products") renderDetailPage("products");
  if (page === "services") renderDetailPage("services");
  observeReveals();
});
