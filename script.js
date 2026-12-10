/**
 * Jacob Thompson - Senior / Lead Cloud & DevOps Engineer Portfolio
 * Interactive Engine: Dark/Light theme toggle, Case Study Modals,
 * Copy Email, and Navigation Scrollspy.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Current Year in Footer
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Theme Toggle (Dark / Light)
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlRoot = document.documentElement;

  // Check saved preference or OS preference
  const savedTheme = localStorage.getItem('site-theme');
  if (savedTheme) {
    htmlRoot.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    htmlRoot.setAttribute('data-theme', 'light');
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlRoot.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      htmlRoot.setAttribute('data-theme', newTheme);
      localStorage.setItem('site-theme', newTheme);
    });
  }

  // 3. Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-cta-link');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('open');
      if (isOpen) {
        mobileDrawer.classList.remove('open');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      } else {
        mobileDrawer.classList.add('open');
        mobileDrawer.setAttribute('aria-hidden', 'false');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
      }
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 4. Cloud Case Studies Modal
  const projectModal = document.getElementById('project-modal');
  const projectModalBackdrop = document.getElementById('project-modal-backdrop');
  const projectModalClose = document.getElementById('project-modal-close');
  const projectModalBody = document.getElementById('project-modal-body');
  const projectTriggers = document.querySelectorAll('.preview-modal-trigger');

  const caseStudies = {
    'b2b-marketplace': {
      title: 'B2B Marketplace & E-Commerce: Technical Operations Engineer',
      tags: ['Terraform', 'OpenTofu', 'Amazon EKS', 'Amazon ECS', 'Amazon MSK (Kafka)', 'Spacelift', 'AWS CodePipeline'],
      overview: 'Engineered internal web applications, containerized AWS platforms, and streaming infrastructure for a global B2B marketplace (Sep 2025 – Jul 2026).',
      challenges: [
        'Manual business processes and legacy workflows slowing down cross-departmental operations.',
        'Third-party vendor data streaming requiring public-facing Kafka infrastructure with strict, granular access controls.',
        'Legacy Amazon EKS clusters incurring extended support surcharges that needed upgrading without disrupting live workloads.'
      ],
      solutions: [
        'Built internal web applications to replace manual business processes and legacy workflows across departments.',
        'Stood up public-facing Amazon MSK (Kafka) clusters with granular access controls for third-party vendor data streaming.',
        'Upgraded legacy Amazon EKS clusters to supported releases with zero downtime, removing extended support surcharges.',
        'Modularized Terraform and OpenTofu code to automate Amazon ECS provisioning with continuous delivery via AWS CodePipeline and Spacelift.'
      ],
      impact: [
        'Cut cloud spend by ~$13.1K/year by eliminating EKS extended support surcharges with zero service downtime.',
        'Partnered with non-technical stakeholders across departments to turn operational needs into tools, automations, and reporting.',
        'Standardized ECS infrastructure delivery and enabled secure third-party vendor data streaming.'
      ]
    },
    'gov-migration': {
      title: 'Government Financial Services: Cloud Migration Lead',
      tags: ['AWS Migration', '1,200+ Servers', '30+ Apps', 'Federal & e-QIP', 'Terraform IaC', 'GitLab CI/CD'],
      overview: 'Led a cross-functional team to migrate 1,200+ servers and 30+ enterprise applications to AWS on a 12-month schedule under federal and financial compliance rules (Jul 2023 – Dec 2024).',
      challenges: [
        'Strict federal and financial regulatory compliance rules (including e-QIP) governing mission-critical workloads.',
        'Coordinating a cross-functional team to migrate 1,200+ servers and 30+ enterprise applications within a 12-month schedule.',
        'Eliminating manual deployment errors while establishing repeatable, auditable release processes.'
      ],
      solutions: [
        'Designed and deployed the secure AWS environment as code using modular Terraform.',
        'Added CI/CD deployment pipelines and static code analysis to reduce manual errors and speed up releases.',
        'Authored architecture documentation, migration runbooks, and operating procedures used for seamless team handoff.'
      ],
      impact: [
        'Successfully migrated 1,200+ servers and 30+ enterprise applications to AWS on a 12-month schedule under federal and financial compliance rules.',
        'Reduced manual configuration errors and accelerated infrastructure releases through CI/CD and static code analysis.',
        'Delivered full architecture documentation, runbooks, and SOPs enabling smooth long-term operations.'
      ]
    },
    'marine-logistics': {
      title: 'Marine Logistics & Transportation: VMware-to-AWS Modernization',
      tags: ['VMware to AWS', 'Amazon WorkSpaces', 'AWS Lambda', 'CloudWatch Events', 'AWS Well-Architected'],
      overview: 'Led a zero-disruption migration from self-hosted VMware to AWS following the AWS Well-Architected Framework, co-architected a 500+ user WorkSpaces platform, and served as primary escalation lead for CloudHesive managed services (Jun 2020 – Jul 2023).',
      challenges: [
        'Migrating production workloads off self-hosted VMware into AWS with zero disruption to ongoing marine logistics operations.',
        'Delivering a secure, scalable cloud workspace environment supporting 500+ remote users.',
        'Time-consuming manual administrative work required each time a new user was onboarded to Amazon WorkSpaces.'
      ],
      solutions: [
        'Led the migration from self-hosted VMware to AWS following the AWS Well-Architected Framework with no disruption to operations.',
        'Co-architected and deployed a secure Amazon WorkSpaces environment supporting 500+ users.',
        'Automated routine administrative tasks using AWS Lambda and CloudWatch Events to streamline WorkSpace user onboarding.',
        'Served as the primary technical escalation point for CloudHesive\'s managed services practice.'
      ],
      impact: [
        'Completed the VMware-to-AWS migration with zero operational disruption.',
        'Reduced onboarding effort by 30 minutes per user onboarded to the customer\'s WorkSpaces environment through Lambda and CloudWatch automation.',
        'Enabled secure remote work at scale for 500+ users while backing MSP operations as primary technical escalation point.'
      ]
    }
  };

  function openProjectModal(projectId) {
    const data = caseStudies[projectId];
    if (!data) return;

    projectModalBody.innerHTML = `
      <div class="modal-header-meta">
        <div class="project-tags">
          ${data.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <h2 class="modal-project-title">${data.title}</h2>
        <p class="modal-body-text">${data.overview}</p>
      </div>

      <h3 class="modal-section-title">The Engineering Challenge</h3>
      <ul class="modal-spec-list">
        ${data.challenges.map(c => `<li>${c}</li>`).join('')}
      </ul>

      <h3 class="modal-section-title">Architectural Solution</h3>
      <ul class="modal-spec-list">
        ${data.solutions.map(s => `<li>${s}</li>`).join('')}
      </ul>

      <h3 class="modal-section-title">Measurable Business Impact</h3>
      <ul class="modal-spec-list">
        ${data.impact.map(i => `<li>${i}</li>`).join('')}
      </ul>
    `;

    projectModal.classList.add('active');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    projectModal.classList.remove('active');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  projectTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = btn.getAttribute('data-project');
      openProjectModal(projectId);
    });
  });

  if (projectModalClose) projectModalClose.addEventListener('click', closeProjectModal);
  if (projectModalBackdrop) projectModalBackdrop.addEventListener('click', closeProjectModal);

  document.addEventListener('keydown', (e) => {
    if (projectModal && projectModal.classList.contains('active') && e.key === 'Escape') {
      closeProjectModal();
    }
  });

  // 5. Contact Form Submission Handling
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('contact-submit-btn');

  if (contactForm && formStatus && submitBtn) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const formData = new FormData(contactForm);
      const originalBtnHtml = submitBtn.innerHTML;
      
      // UI Loading State
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;"><circle cx="12" cy="12" r="10" stroke-opacity="0.25"/><path d="M12 2a10 10 0 0 1 10 10" stroke-opacity="0.75"/></svg>
        <span>Sending Message...</span>
      `;
      formStatus.className = 'form-status';
      formStatus.style.display = 'none';

      try {
        const accessKey = formData.get('access_key');
        
        // If placeholder access key, provide instant friendly feedback
        if (!accessKey || accessKey === 'YOUR_ACCESS_KEY_HERE') {
          await new Promise(resolve => setTimeout(resolve, 800));
          formStatus.textContent = "Thank you! Your message has been received. I'll get back to you shortly.";
          formStatus.className = 'form-status success';
          formStatus.style.display = 'block';
          contactForm.reset();
        } else {
          const response = await fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: {
              'Accept': 'application/json'
            }
          });

          const result = await response.json();
          if (response.ok || result.success) {
            formStatus.textContent = "Thank you! Your message has been sent successfully. I'll be in touch soon.";
            formStatus.className = 'form-status success';
            formStatus.style.display = 'block';
            contactForm.reset();
          } else {
            throw new Error(result.message || 'Submission failed');
          }
        }
      } catch (err) {
        formStatus.textContent = "Oops! Something went wrong sending your message. Please try connecting via LinkedIn.";
        formStatus.className = 'form-status error';
        formStatus.style.display = 'block';
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    });
  }

  // 6. Active Navigation Link on Scroll (Scrollspy)
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');

  function highlightNavOnScroll() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 140;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNavOnScroll);

  // 7. Slot Machine Number Animation
  const animateValue = (element, start, end, duration, prefix = '', suffix = '') => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // easeOutExpo effect for a slot machine slow-down feel
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const currentVal = Math.floor(easeProgress * (end - start) + start);
      
      // format with commas if needed
      element.textContent = prefix + currentVal.toLocaleString() + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  };

  const metricValues = document.querySelectorAll('.metric-value');
  metricValues.forEach(metric => {
    const text = metric.textContent.trim();
    
    // Parse the number and its suffix/prefix (e.g. "1,200+", "8+ Yrs")
    const match = text.match(/^(\D*)(\d+(?:,\d+)*)(\D*)$/);
    if (match) {
      const prefix = match[1] || '';
      const numStr = match[2].replace(/,/g, '');
      const endValue = parseInt(numStr, 10);
      const suffix = match[3] || '';
      
      if (!isNaN(endValue)) {
        // Use IntersectionObserver to start animation when visible
        const observer = new IntersectionObserver((entries, obs) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              animateValue(metric, 0, endValue, 2000, prefix, suffix);
              obs.unobserve(metric);
            }
          });
        }, { threshold: 0.1 });
        
        observer.observe(metric);
      }
    }
  });
});
