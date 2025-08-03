// Default data for the CV
const defaultData = {
    personalInfo: {
        name: "أمير هادي",
        title: "خبير الذكاء الاصطناعي وإنترنت الأشياء والحوسبة السحابية",
        email: "ameer.hadi@uobabylon.edu.iq",
        phone: "+964 770 123 4567",
        linkedin: "https://linkedin.com/in/ameerhadi",
        github: "https://github.com/AI-IoT-Cloud-Expert",
        about: "خبير متخصص في مجال الذكاء الاصطناعي وإنترنت الأشياء والحوسبة السحابية مع أكثر من 8 سنوات من الخبرة في تطوير الحلول التقنية المبتكرة. أتمتع بخبرة واسعة في تصميم وتطوير أنظمة ذكية متقدمة، وتطبيق تقنيات التعلم الآلي والذكاء الاصطناعي في مختلف المجالات. أسعى دائماً لتطوير حلول تقنية مبتكرة تساهم في تحسين الأداء وزيادة الكفاءة في بيئات العمل المختلفة."
    },
    experience: [
        {
            title: "كبير مهندسي الذكاء الاصطناعي",
            company: "شركة التقنيات المتقدمة",
            date: "2022 - الحاضر",
            description: "قيادة فريق من المهندسين في تطوير حلول الذكاء الاصطناعي المتقدمة. تصميم وتطوير نماذج التعلم الآلي لتحليل البيانات الضخمة. إدارة مشاريع إنترنت الأشياء والحوسبة السحابية."
        },
        {
            title: "مهندس حلول إنترنت الأشياء",
            company: "مؤسسة الابتكار التقني",
            date: "2020 - 2022",
            description: "تطوير أنظمة إنترنت الأشياء المتكاملة للمدن الذكية. تصميم شبكات الاستشعار والتحكم عن بُعد. تطبيق تقنيات الحوسبة السحابية لمعالجة البيانات."
        },
        {
            title: "مطور تطبيقات الذكاء الاصطناعي",
            company: "مركز البحوث التقنية",
            date: "2018 - 2020",
            description: "تطوير تطبيقات الذكاء الاصطناعي لمعالجة اللغات الطبيعية ورؤية الحاسوب. البحث والتطوير في مجال التعلم العميق. تطوير نماذج التنبؤ والتحليل الذكي."
        },
        {
            title: "مهندس برمجيات",
            company: "شركة الحلول الرقمية",
            date: "2016 - 2018",
            description: "تطوير تطبيقات الويب والهاتف المحمول. العمل مع قواعد البيانات الضخمة وأنظمة التوزيع. تطبيق أفضل الممارسات في هندسة البرمجيات."
        }
    ],
    education: [
        {
            degree: "دكتوراه في علوم الحاسوب - الذكاء الاصطناعي",
            institution: "جامعة بابل",
            date: "2020",
            description: "تخصص في الذكاء الاصطناعي والتعلم الآلي مع التركيز على تطبيقات إنترنت الأشياء والحوسبة السحابية."
        },
        {
            degree: "ماجستير في هندسة الحاسوب",
            institution: "جامعة بغداد",
            date: "2016",
            description: "تخصص في أنظمة الحاسوب المدمجة وشبكات الاستشعار اللاسلكية."
        },
        {
            degree: "بكالوريوس في هندسة الحاسوب",
            institution: "جامعة التكنولوجيا",
            date: "2014",
            description: "تخصص في هندسة الحاسوب مع التركيز على البرمجة وتصميم الأنظمة."
        }
    ],
    skills: {
        "الذكاء الاصطناعي والتعلم الآلي": [
            { name: "Python", level: "خبير" },
            { name: "TensorFlow", level: "متقدم" },
            { name: "PyTorch", level: "متقدم" },
            { name: "Scikit-learn", level: "خبير" },
            { name: "OpenCV", level: "متقدم" },
            { name: "Natural Language Processing", level: "متقدم" }
        ],
        "إنترنت الأشياء": [
            { name: "Arduino", level: "خبير" },
            { name: "Raspberry Pi", level: "خبير" },
            { name: "MQTT", level: "متقدم" },
            { name: "LoRaWAN", level: "متقدم" },
            { name: "Sensor Networks", level: "خبير" },
            { name: "Edge Computing", level: "متقدم" }
        ],
        "الحوسبة السحابية": [
            { name: "AWS", level: "متقدم" },
            { name: "Microsoft Azure", level: "متقدم" },
            { name: "Google Cloud Platform", level: "متوسط" },
            { name: "Docker", level: "متقدم" },
            { name: "Kubernetes", level: "متوسط" },
            { name: "Serverless Computing", level: "متقدم" }
        ],
        "البرمجة وقواعد البيانات": [
            { name: "JavaScript", level: "متقدم" },
            { name: "Node.js", level: "متقدم" },
            { name: "React", level: "متقدم" },
            { name: "MongoDB", level: "متقدم" },
            { name: "PostgreSQL", level: "متقدم" },
            { name: "Redis", level: "متوسط" }
        ]
    },
    projects: [
        {
            title: "نظام المدينة الذكية المتكامل",
            description: "تطوير نظام شامل للمدينة الذكية يتضمن شبكة من أجهزة الاستشعار لمراقبة جودة الهواء، حركة المرور، واستهلاك الطاقة. النظام يستخدم الذكاء الاصطناعي لتحليل البيانات وتقديم توصيات لتحسين الخدمات الحضرية.",
            technologies: ["Python", "TensorFlow", "AWS IoT", "MQTT", "React", "MongoDB"],
            github: "https://github.com/AI-IoT-Cloud-Expert/smart-city-system",
            demo: "https://smart-city-demo.example.com"
        },
        {
            title: "منصة التحليل الذكي للبيانات الصناعية",
            description: "منصة متقدمة لتحليل البيانات الصناعية باستخدام تقنيات التعلم الآلي للتنبؤ بأعطال المعدات وتحسين الصيانة الوقائية. المنصة تدعم معالجة البيانات في الوقت الفعلي وتوفر لوحات تحكم تفاعلية.",
            technologies: ["Python", "Apache Kafka", "Elasticsearch", "Kibana", "Docker", "Azure"],
            github: "https://github.com/AI-IoT-Cloud-Expert/industrial-analytics",
            demo: "https://industrial-analytics-demo.example.com"
        },
        {
            title: "نظام الزراعة الذكية",
            description: "حل متكامل للزراعة الذكية يستخدم أجهزة الاستشعار لمراقبة رطوبة التربة، درجة الحرارة، والإضاءة. النظام يستخدم الذكاء الاصطناعي لتحسين جدولة الري والتسميد تلقائياً.",
            technologies: ["Arduino", "Raspberry Pi", "Python", "LoRaWAN", "AWS", "React Native"],
            github: "https://github.com/AI-IoT-Cloud-Expert/smart-agriculture",
            demo: "https://smart-agriculture-demo.example.com"
        },
        {
            title: "مساعد ذكي لخدمة العملاء",
            description: "تطوير مساعد ذكي متقدم لخدمة العملاء يستخدم معالجة اللغات الطبيعية والتعلم العميق لفهم استفسارات العملاء وتقديم إجابات دقيقة ومفيدة. المساعد يدعم اللغة العربية والإنجليزية.",
            technologies: ["Python", "BERT", "Transformers", "FastAPI", "Redis", "PostgreSQL"],
            github: "https://github.com/AI-IoT-Cloud-Expert/ai-customer-assistant",
            demo: "https://ai-assistant-demo.example.com"
        }
    ]
};

// Function to populate the website with default data
function populateWebsite() {
    // Update personal information
    document.getElementById('email').textContent = defaultData.personalInfo.email;
    document.getElementById('phone').textContent = defaultData.personalInfo.phone;
    document.getElementById('linkedin').href = defaultData.personalInfo.linkedin;
    document.getElementById('linkedin').textContent = 'LinkedIn Profile';
    
    // Update about section
    document.getElementById('about-text').textContent = defaultData.personalInfo.about;
    
    // Update contact section
    document.getElementById('contact-email').textContent = defaultData.personalInfo.email;
    document.getElementById('contact-linkedin').href = defaultData.personalInfo.linkedin;
    document.getElementById('contact-linkedin').textContent = 'الملف الشخصي';
    
    // Populate experience
    populateTimeline('experience-timeline', defaultData.experience);
    
    // Populate education
    populateTimeline('education-timeline', defaultData.education);
    
    // Populate skills
    populateSkills();
    
    // Populate projects
    populateProjects();
}

// Function to populate timeline sections (experience and education)
function populateTimeline(containerId, items) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    items.forEach(item => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item fade-in';
        
        if (item.degree) {
            // Education item
            timelineItem.innerHTML = `
                <div class="timeline-date">${item.date}</div>
                <div class="timeline-title">${item.degree}</div>
                <div class="timeline-company">${item.institution}</div>
                <div class="timeline-description">${item.description}</div>
            `;
        } else {
            // Experience item
            timelineItem.innerHTML = `
                <div class="timeline-date">${item.date}</div>
                <div class="timeline-title">${item.title}</div>
                <div class="timeline-company">${item.company}</div>
                <div class="timeline-description">${item.description}</div>
            `;
        }
        
        container.appendChild(timelineItem);
    });
}

// Function to populate skills section
function populateSkills() {
    const container = document.getElementById('skills-grid');
    container.innerHTML = '';
    
    Object.entries(defaultData.skills).forEach(([category, skills]) => {
        const skillCategory = document.createElement('div');
        skillCategory.className = 'skill-category fade-in';
        
        let skillsHTML = `<h3>${category}</h3>`;
        skills.forEach(skill => {
            skillsHTML += `
                <div class="skill-item">
                    <span class="skill-name">${skill.name}</span>
                    <span class="skill-level">${skill.level}</span>
                </div>
            `;
        });
        
        skillCategory.innerHTML = skillsHTML;
        container.appendChild(skillCategory);
    });
}

// Function to populate projects section
function populateProjects() {
    const container = document.getElementById('projects-grid');
    container.innerHTML = '';
    
    defaultData.projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card fade-in';
        
        let techTags = '';
        project.technologies.forEach(tech => {
            techTags += `<span class="tech-tag">${tech}</span>`;
        });
        
        projectCard.innerHTML = `
            <div class="project-image">
                <i class="fas fa-code"></i>
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tech">${techTags}</div>
                <div class="project-links">
                    <a href="${project.github}" target="_blank" class="project-link">
                        <i class="fab fa-github"></i> GitHub
                    </a>
                    <a href="${project.demo}" target="_blank" class="project-link">
                        <i class="fas fa-external-link-alt"></i> عرض توضيحي
                    </a>
                </div>
            </div>
        `;
        
        container.appendChild(projectCard);
    });
}

// Smooth scrolling for navigation links
function setupSmoothScrolling() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navigation
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Intersection Observer for fade-in animations
function setupAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Active navigation link highlighting
function setupActiveNavigation() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    populateWebsite();
    setupSmoothScrolling();
    
    // Setup animations after a short delay to ensure content is loaded
    setTimeout(() => {
        setupAnimations();
    }, 100);
    
    setupActiveNavigation();
    
    // Add some interactive effects
    document.querySelectorAll('.timeline-item, .skill-category, .project-card, .contact-card').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// Function to update content (for future use when user provides real data)
function updateContent(newData) {
    // This function can be used later to update the content with real user data
    Object.assign(defaultData, newData);
    populateWebsite();
}

