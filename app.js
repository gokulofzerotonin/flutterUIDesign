let currentScreen = "welcome";
let historyStack = [];
let isGoingBack = false;
let isLoading = false;
let currentLogo = "assets/logo-symbol.svg";
let demoLogo = "assets/Logo-Text-Blue.svg";

const phone = null; // No longer globally fixed, handled in render()
const tablet = null;

// window.setTheme is removed as the app now uses a single refined theme.

// Theme initialization moved to the bottom of file to ensure screens/render are defined

const skeletonTemplate = `
  <div class="screen" style="opacity: 1;">
    <div class="skeleton-title skeleton" style="margin: 20px; width: 40%"></div>
    <div class="banner-progress skeleton" style="margin: 0 20px 20px 20px; height: 80px; border:none;"></div>
    <div class="skeleton-card skeleton" style="margin: 0 20px 20px 20px; height: 160px; border-radius: 16px;"></div>
    <div class="skeleton-card skeleton" style="margin: 0 20px 20px 20px; height: 160px; border-radius: 16px;"></div>
  </div>
`;

let isBannerDismissed = false;
function dismissBanner(event) {
  event.stopPropagation();
  isBannerDismissed = true;
  document.querySelector('.banner-progress').style.display = 'none';
}

const bottomNav = (active) => `
  <div class="bottom-nav">
    <div class="nav-item ${active === 'home' || active === 'work' ? 'active' : ''}" onclick="navigate('jobs')">
      <img src="assets/icons/ic_home.svg" class="nav-icon" />
    </div>
    <div class="nav-item ${active === 'apps' ? 'active' : ''}" onclick="navigate('applications_list')">
      <img src="assets/icons/ic_work.svg" class="nav-icon" />
    </div>
    <div class="nav-item ${active === 'profile' ? 'active' : ''}" onclick="navigate('profile_overview')">
      <img src="assets/icons/ic_profile.svg" class="nav-icon" />
    </div>
  </div>
`;

// Sidebars for clinical/precision layouts are removed as we consolidate to a single mobile-first design.

function navigate(screen) {
  if (currentScreen !== screen) {
    historyStack.push(currentScreen);
    currentScreen = screen;
    isGoingBack = false;

    if (screen === 'jobs' || screen === 'locums') {
      isLoading = true;
      render();
      setTimeout(() => {
        isLoading = false;
        render();
      }, 600);
    } else {
      render();
    }
  }
}

function goBack() {
  if (historyStack.length > 0) {
    currentScreen = historyStack.pop();
    isGoingBack = true;
    render();
  }
}

const screens = {
  /* 🌟 WELCOME */
  welcome: (type) => `
    <div class="screen">
      <div class="screen-content text-center" style="padding-top:60px;">
        <img src="${currentLogo}" style="height:80px; margin-bottom:32px;" />
        <h1>Welcome to Zerotonin</h1>
        <p style="margin-bottom:40px;">A public-service–grade platform<br/>built by doctors, for doctors.</p>
        
        <button class="btn btn-primary" onclick="navigate('login')">
          Get Started
        </button>
        
        <p class="text-muted" style="font-size:13px; margin-top:24px;">
          Trusted medical career infrastructure
        </p>
      </div>
    </div>
  `,

  /* 🔐 AUTHENTICATION */
  login: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">
          <img src="assets/icons/ic_back.svg" style="width:var(--ic-md);" />
        </button>
        <h2 class="header-title">${currentScreen === 'login' ? 'Login' : 'Verification'}</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="step-indicator" style="padding: 0 20px;">
        <div class="step-dot active"></div>
        <div class="step-dot"></div>
        <div class="step-dot"></div>
      </div>
      <div class="screen-content">
        <h1>Mobile Number</h1>
        <p>Enter your phone number to receive a verification code.</p>
        
        <div class="input-group">
          <label class="input-label">Phone Number</label>
          <input type="tel" placeholder="+91 98765 43210" class="input" />
        </div>

        <button class="btn btn-primary mt-auto" onclick="navigate('otp')">
          Continue
        </button>
      </div>
    </div>
  `,

  otp: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">←</button>
        <h2 class="header-title">Verification</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="step-indicator" style="padding: 0 20px;">
        <div class="step-dot active"></div>
        <div class="step-dot active"></div>
        <div class="step-dot"></div>
      </div>
      <div class="screen-content">
        <h1>Enter Code</h1>
        <p>We've sent a 6-digit verification code to your mobile number.</p>
        
        <div class="input-group">
          <label class="input-label">Verification Code</label>
          <input type="number" placeholder="0 0 0 0 0 0" class="input" />
        </div>

        <button class="btn btn-primary mt-auto" onclick="navigate('onboarding_name')">
          Verify
        </button>
        <button class="btn btn-ghost">Resend Code</button>
      </div>
    </div>
  `,

  onboarding_name: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">
          <img src="assets/icons/ic_back.svg" style="width:var(--ic-md);" />
        </button>
        <h2 class="header-title">Profile Setup</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="screen-content">
        <h1>Let's get started</h1>
        <p>Tell us a bit about yourself</p>
        
        <div class="input-group">
          <label class="input-label">Full Name</label>
          <input type="text" placeholder="Dr. Jane Doe" class="input" />
        </div>
        
        <div class="input-group">
          <label class="input-label">Email Address</label>
          <input type="email" placeholder="jane.doe@example.com" class="input" />
        </div>

        <button class="btn btn-primary mt-auto" onclick="navigate('intent')">
          Continue
        </button>
      </div>
    </div>
  `,

  intent: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">
          <img src="assets/icons/ic_back.svg" style="width:var(--ic-md);" />
        </button>
        <h2 class="header-title">Registration</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="screen-content">
        <h1>Your Intent</h1>
        <p>How would you like to use Zerotonin?</p>
        
        <div class="card" onclick="navigate('specialty')">
          <h3>Actively looking</h3>
          <p style="margin:0; font-size:13px;">I want to find permanent job opportunities</p>
        </div>
        
        <div class="card" onclick="navigate('specialty')">
          <h3>Locums</h3>
          <p style="margin:0; font-size:13px;">I'm looking for temporary/shift-based work</p>
        </div>
        
        <div class="card" onclick="navigate('jobs')">
          <h3>Just browsing</h3>
          <p style="margin:0; font-size:13px;">I want to see what's available first</p>
        </div>
      </div>
    </div>
  `,

  specialty: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">
          <img src="assets/icons/ic_back.svg" style="width:var(--ic-md);" />
        </button>
        <h2 class="header-title">Registration</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="screen-content">
        <h1>Specialty</h1>
        <p>Select your primary medical specialty</p>
        
        <div class="input-group">
          <input type="text" placeholder="Search specialty..." class="input" />
        </div>
        
        <div style="overflow-y:auto; flex:1;">
          ${["General Medicine", "Pulmonology", "Cardiology", "Pediatrics", "Dermatology", "Surgery"].map(s => `
            <div class="list-item" onclick="navigate('education')">
              <span>${s}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `,

  education: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">
          <img src="assets/icons/ic_back.svg" style="width:var(--ic-md);" />
        </button>
        <h2 class="header-title">Registration</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="screen-content">
        <h1>Education</h1>
        <p>Add your primary qualification</p>
        
        <div class="input-group">
          <label class="input-label">Primary Degree</label>
          <select class="input">
            <option>MBBS</option>
            <option>BDS</option>
            <option>Other</option>
          </select>
        </div>
        
        <div class="input-group">
          <label class="input-label">College/University</label>
          <input type="text" placeholder="Search college..." class="input" />
        </div>
        
        <button class="btn btn-primary mt-auto" onclick="navigate('registration')">
          Continue
        </button>
      </div>
    </div>
  `,

  registration: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">
          <img src="assets/icons/ic_back.svg" style="width:var(--ic-md);" />
        </button>
        <h2 class="header-title">Registration</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="screen-content">
        <h1>Registration Details</h1>
        <p>Medical council registration details</p>
        
        <div class="input-group">
          <label class="input-label">Medical Council</label>
          <input type="text" placeholder="State/National Council" class="input" />
        </div>
        
        <div class="input-group">
          <label class="input-label">Registration Number</label>
          <input type="text" placeholder="12345-ABC" class="input" />
        </div>
        
        <button class="btn btn-primary mt-auto" onclick="navigate('upload_doc')">
          Continue
        </button>
      </div>
    </div>
  `,

  upload_doc: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">
          <img src="assets/icons/ic_back.svg" style="width:var(--ic-md);" />
        </button>
        <h2 class="header-title">Registration</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="screen-content">
        <h1>Upload Documents</h1>
        <p>Upload your registration certificate or ID</p>
        
        <div class="card text-center" style="border: 2px dashed var(--border); background: rgba(0,0,0,0.02); padding: 40px 20px;">
          <img src="assets/icons/ic_apps.svg" style="width:var(--ic-lg); opacity:0.5; margin-bottom:12px;" />
          <p style="margin:0;">Tap to upload document</p>
          <p class="text-muted" style="font-size:var(--fs-sm); margin-top:4px;">PDF, JPG or PNG (Max 5MB)</p>
        </div>
        
        <button class="btn btn-primary mt-auto" onclick="navigate('verification_pending')">
          Submit for Verification
        </button>
      </div>
    </div>
  `,

  verification_pending: (type) => `
    <div class="screen">
      <div class="header-app">
        <div style="width:36px;"></div>
        <h2 class="header-title">Registration</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="screen-content text-center">
        <div style="margin-top:40px;">
          <img src="assets/icons/ic_pending.svg" style="width:var(--ic-lg); color:var(--warning); margin-bottom:24px;" />
          <h1>Verification Pending</h1>
          <p>We're reviewing your documents. This usually takes 24-48 hours.</p>
          
          <div class="card" style="background: var(--bg-subtle); border-left: 4px solid var(--warning); margin-top:24px;">
            <p style="color: var(--warning); margin:0; font-size:14px; font-weight:600;">Some features may be restricted until verified.</p>
          </div>
        </div>
        
        <button class="btn btn-primary mt-auto" onclick="navigate('jobs')">
          Go to Job Feed
        </button>
      </div>
    </div>
  `,

  /* 🧑⚕️ HOME & JOBS */
  jobs: (type) => `
    <div class="screen">
      <div class="header-app" style="justify-content: space-between; background: #F4F7FA;">
        <div class="header-select" onclick="toggleJobType()">
          Permanent Jobs
        </div>
        <div style="display:flex; gap:12px;">
           <div class="header-action" style="background: white; border:1px solid var(--border);">
            <img src="assets/icons/ic_heart.svg" style="width:20px; color: #EF4444;" />
          </div>
          <div class="header-action" style="background: white; border:1px solid var(--border);">
            <img src="assets/icons/ic_notifs_badge.svg" style="width:20px;" />
          </div>
        </div>
      </div>
      
      <div class="screen-content" style="padding-top:12px; background: #E9F0F7;">
        ${!isBannerDismissed ? `
        <div class="banner-progress animate-fade-in" onclick="navigate('upload_doc')">
          <div class="banner-close" onclick="dismissBanner(event)">✕</div>
          <div class="banner-progress-header">
            <div style="width:28px; height:28px; background:var(--warning); border-radius:50%; display:flex; align-items:center; justify-content:center; color:white; font-size:16px;">!</div>
            <div style="flex:1;">
              <p style="margin:0; font-weight:700; font-size:14px; color:var(--text-primary);">Complete your profile – 75% done!</p>
            </div>
          </div>
          <div class="progress-bar-container">
            <div class="progress-bar-fill"></div>
          </div>
        </div>
        ` : ''}

        <div class="search-summary">
          <div style="display:flex; align-items:center; gap:12px;">
            <div style="width:40px; height:40px; background:#F1F5F9; border-radius:12px; display:flex; align-items:center; justify-content:center; color:var(--brand);">
              <img src="assets/icons/ic_work.svg" style="width:20px;" />
            </div>
            <div>
              <p style="margin:0; font-size:11px; color:var(--text-muted); font-weight:600; text-transform:uppercase;">Showing Jobs for</p>
              <p style="margin:0; font-weight:700; font-size:14px;">MD Pulmonary Medicine</p>
            </div>
          </div>
          <button class="btn btn-secondary btn-compact" style="padding:8px 16px; font-size:12px; font-weight:700; border-radius:10px;">Change</button>
        </div>

        <div class="flex-between" style="margin-bottom:16px;">
          <h2 style="margin:0; font-size:16px; color: var(--text-primary);">Available jobs (3)</h2>
          <div style="display:flex; gap:12px; align-items:center;">
            <div style="display:flex; align-items:center; gap:4px; font-size:12px; font-weight:700; color:var(--text-secondary); cursor:pointer;">
              Sort <img src="assets/icons/ic_sort.svg" style="width:14px;" />
            </div>
            <div style="height:12px; width:1px; background:var(--border);"></div>
            <div style="display:flex; align-items:center; gap:4px; font-size:12px; font-weight:700; color:var(--text-secondary); cursor:pointer;">
              Filter <img src="assets/icons/ic_filter.svg" style="width:14px;" />
            </div>
          </div>
        </div>

        ${[
      { title: "Consultant Pulmonologist", hospital: "Multispecialty Hospital", loc: "Kottayam", badge: "Hot", brandIcon: "assets/icons/ic_verified.svg" },
      { title: "Senior Resident", hospital: "Caritas Hospital", loc: "Kottayam", badge: "Immediate Joiner", brandIcon: "assets/icons/ic_hospital.svg" },
      { title: "Junior Resident", hospital: "City General Hospital", loc: "Kottayam", badge: "Competitive Salary", brandIcon: "assets/icons/ic_hospital.svg" }
    ].map((job, idx) => `
          <div class="card-grid animate-fade-in" style="animation-delay: ${idx * 0.1}s;" onclick="navigate('job_detail_verified')">
            <div class="heart-float" onclick="event.stopPropagation();">
              <img src="assets/icons/ic_heart.svg" />
            </div>
            
            <div class="card-row-top">
              <div class="logo-frame">
                <img src="${job.brandIcon}" style="width:100%;" />
              </div>
              <div class="top-metadata">
                <div class="institution-type">${job.hospital}</div>
                <div class="location-tag">
                  <img src="assets/icons/ic_location.svg" style="width:12px;" />
                  ${job.loc}
                </div>
              </div>
            </div>
            
            <div class="card-row-mid" style="padding-bottom: 8px;">
              <h3 class="post-name">${job.title}</h3>
              <div style="display:flex; gap:8px; margin-top:8px;">
                <span class="badge" style="background: #F1F5F9; color: var(--text-secondary); border:none; font-size:9px; padding:2px 8px;">Full-time</span>
                <span class="badge" style="background: #E0F2FE; color: #0369A1; border:none; font-size:9px; padding:2px 8px;">${job.badge}</span>
              </div>
            </div>
            
            <div class="action-block-row">
              <div class="action-block-view">
                Expand View
              </div>
            </div>
          </div>
        `).join('')}
      </div>
      ${bottomNav('home')}
    </div>
  `,

  job_detail_verified: (type) => `
    <div class="screen">
      <div class="header-app" style="background: white;">
        <button class="back-btn" onclick="goBack()">
          <img src="assets/icons/ic_back.svg" style="width:var(--ic-md);" />
        </button>
        <span class="detail-badge-verified">Verified</span>
        <div class="header-action" style="cursor:pointer; margin-left:auto; background: #F1F5F9;">
          <img src="assets/icons/ic_add.svg" style="width:var(--ic-md);" />
        </div>
      </div>
      <div class="screen-content" style="background: #F8FAFC; padding-top: 12px;">
        <div class="job-detail-container">
          <div class="job-detail-card">
            <div class="job-detail-header">
              <h1 class="job-detail-title">Consultant Pulmonologist</h1>
              <span class="job-detail-code">V011</span>
            </div>

            <div class="detail-row" style="margin-bottom: 20px;">
              <img src="assets/icons/ic_hospital.svg" class="job-detail-icon" style="margin-right: 12px; opacity: 1;" />
              <div>
                <p style="margin:0; font-weight:700; color:var(--text-primary);">Caritas Hospital</p>
                <p style="margin:0; font-size:12px; color:var(--text-secondary);">Multispecialty Hospital</p>
              </div>
            </div>

            <div class="detail-row" style="margin-bottom: 24px;">
              <img src="assets/icons/ic_location.svg" class="job-detail-icon" style="margin-right: 12px;" />
              <span class="detail-value" style="font-weight: 600;">Kottayam, Kerala</span>
            </div>

            <div class="detail-row-group">
                <div class="detail-col">
                    <span class="detail-label" style="font-size: 11px; text-transform: uppercase; color: var(--text-muted); margin-bottom: 4px;">Salary</span>
                    <span class="detail-value highlight" style="font-weight: 700; font-size: 15px;">₹ 1-1.5 Lakhs /mo</span>
                </div>
                <div class="detail-col">
                    <span class="detail-label" style="font-size: 11px; text-transform: uppercase; color: var(--text-muted); margin-bottom: 4px;">Experience</span>
                    <span class="detail-value" style="font-weight: 700; font-size: 15px;">0-3 Years</span>
                </div>
            </div>

            <div class="detail-section">
              <h3 class="detail-section-title">Requirements</h3>
              
              <div class="detail-row" style="gap: 10px; align-items: flex-start; margin-bottom: 12px;">
                 <div style="width: 20px; height: 20px; background: #EEF2FF; border-radius: 6px; display: flex; align-items:center; justify-content: center; flex-shrink: 0;">
                    <div style="width: 8px; height: 8px; background: #4F46E5; border-radius: 2px;"></div>
                 </div>
                 <div>
                    <span class="detail-label" style="display: block; font-size: 13px;">Specialty & Qualification</span>
                    <span class="detail-value" style="font-size: 13px; color: var(--text-secondary);">MD/DNB Pulmonary Medicine, Fellowship in bronchoscopy</span>
                 </div>
              </div>

              <div class="detail-row" style="gap: 10px; align-items: flex-start; margin-bottom: 12px;">
                 <div style="width: 20px; height: 20px; background: #ECFDF5; border-radius: 6px; display: flex; align-items:center; justify-content: center; flex-shrink: 0;">
                    <img src="assets/icons/ic_verified.svg" style="width: 12px; height: 12px;" />
                 </div>
                 <div>
                    <span class="detail-label" style="display: block; font-size: 13px;">Essential Skills</span>
                    <span class="detail-value" style="font-size: 13px; color: var(--text-secondary);">OP/IP/ICU/Bronchoscopy</span>
                 </div>
              </div>

              <div class="detail-row" style="gap: 10px; align-items: flex-start;">
                 <div style="width: 20px; height: 20px; background: #FFF7ED; border-radius: 6px; display: flex; align-items:center; justify-content: center; flex-shrink: 0;">
                    <img src="assets/icons/ic_sort.svg" style="width: 12px; height: 12px; transform: rotate(90deg);" />
                 </div>
                 <div>
                    <span class="detail-label" style="display: block; font-size: 13px;">Desirable Skills</span>
                    <span class="detail-value" style="font-size: 13px; color: var(--text-secondary);">Thoracoscopy, Bronchoscopy guided biopsy</span>
                 </div>
              </div>
            </div>

            <div class="detail-footer-actions" style="margin-top: 40px; border-top: 1px solid #F1F5F9; padding-top: 24px;">
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; width: 100%;">
                  <button class="btn-detail-outline" style="flex: 1;">
                    <img src="assets/icons/ic_work.svg" style="width: 16px; opacity: 0.6;" /> Share
                  </button>
                  <button class="btn-detail-outline" style="flex: 1;">
                    <span class="icon-heart-red">❤️</span> Save
                  </button>
              </div>
              <button class="btn-detail-outline btn-apply" style="width: 100%; margin-top: 12px;" onclick="navigate('cv_review')">Apply Now</button>
              <button class="btn-ghost" style="width: 100%; font-size: 12px; margin-top: 8px;">Report this job</button>
            </div>
          </div>
        </div>
      </div>
      ${bottomNav('home')}
    </div>
  `,

  job_detail_unverified: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">
          <img src="assets/icons/ic_back.svg" style="width:var(--ic-md);" />
        </button>
        <h2 class="header-title">Job Details</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="screen-content">
        <h1>Senior Resident – ICU</h1>
        <p style="margin-bottom:4px; font-weight:600;">Private Clinic</p>
        <p style="font-size:13px;">Bangalore • Full-time</p>

        <div class="card" style="margin-top:20px; text-align:center; padding:32px 20px;">
          <img src="assets/icons/ic_pending.svg" style="width:var(--ic-lg); margin-bottom:12px; opacity:0.5;" />
          <h3>Full Details Restricted</h3>
          <p style="font-size:var(--fs-body);">Complete your verification to view salary and hospital contact details.</p>
          <button class="btn btn-secondary" onclick="navigate('upload_doc')">Verify Profile</button>
        </div>
        
        <button class="btn btn-primary mt-auto" disabled>Apply Now</button>
      </div>
    </div>
  `,

  cv_review: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">←</button>
        <h2 class="header-title">Review CV</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="screen-content">
        <h1>Review CV</h1>
        <p>This is how the hospital will see your profile</p>
        
        <div class="card">
          <div class="flex-between">
            <h2 style="margin:0;">Dr. Jane Doe</h2>
            <div class="badge badge-success">Verified</div>
          </div>
          <p style="margin:8px 0;">MD Pulmonology • 5 Years Exp</p>
          <div style="font-size:12px; color:var(--text-muted);">
            MBBS - AIIMS Delhi<br/>
            MD - PGIMER Chandigarh
          </div>
        </div>
        
        <p style="font-size:12px; text-align:center; margin-top:12px;">By applying, you agree to our Terms & Conditions.</p>
        
        <button class="btn btn-primary mt-auto" onclick="navigate('apply_success')">Confirm & Apply</button>
      </div>
    </div>
  `,

  apply_success: (type) => `
    <div class="screen">
      <div class="screen-content text-center">
        <div style="margin-top:80px; margin-bottom:24px;">
          <img src="assets/icons/ic_verified.svg" style="width:64px; color:var(--success);" />
        </div>
        <h1>Application Sent!</h1>
        <p>Your profile has been shared with Multispecialty Hospital.</p>
        
        <button class="btn btn-primary mt-auto" onclick="navigate('applications_list')">Track Application</button>
        <button class="btn btn-ghost" onclick="navigate('jobs')">Back to Jobs</button>
      </div>
    </div>
  `,

  applications_list: (type) => `
    <div class="screen">
      <div class="header-app" style="background: white;">
        <h2 class="header-title">My Applications</h2>
      </div>
      
      <div class="screen-content" style="background: #F8FAFC; padding-top: 12px;">

        <div class="card card-job" onclick="navigate('app_detail_review')">
          <div class="job-logo">
            <img src="assets/icons/ic_hospital.svg" style="width:100%;" />
          </div>
          <div class="job-info">
            <div class="flex-between">
              <span class="badge badge-warning">Under Review</span>
              <span style="font-size:var(--fs-sm); color:var(--text-muted);">1d ago</span>
            </div>
            <h3 style="margin-top:8px; margin-bottom:4px;">Consultant Pulmonologist</h3>
            <p style="font-size:var(--fs-body); margin:0;">Multispecialty Hospital</p>
          </div>
        </div>

        <div class="card card-job">
          <div class="job-logo">
            <img src="assets/icons/ic_hospital.svg" style="width:100%;" />
          </div>
          <div class="job-info">
            <div class="flex-between">
              <span class="badge badge-info">Interview</span>
              <span style="font-size:12px; color:var(--text-muted);">5d ago</span>
            </div>
            <h3 style="margin-top:8px; margin-bottom:4px;">Junior Resident</h3>
            <p style="font-size:13px; margin:0;">City General Hospital</p>
          </div>
        </div>
      </div>
      ${bottomNav('apps')}
    </div>
  `,

  app_detail_review: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">←</button>
        <h2 class="header-title">Application Status</h2>
        <div style="width:36px;"></div>
      </div>
      
      <div class="screen-content">
        <div class="card">
          <h3 style="margin-bottom:4px;">Consultant Pulmonologist</h3>
          <p style="font-size:13px; margin:0; color:var(--text-secondary);">Multispecialty Hospital</p>
        </div>

        <h2 style="font-size:17px; margin-top:24px;">Status Timeline</h2>
        <div style="margin-top:16px; border-left: 2px solid var(--border); padding-left:20px; position:relative; margin-left: 10px;">
          <div style="margin-bottom:24px; position:relative;">
            <div style="position:absolute; left:-27px; top:4px; width:12px; height:12px; background:var(--success); border-radius:50%; box-shadow: 0 0 0 4px var(--bg);"></div>
            <p style="margin:0; font-weight:600; font-size:14px;">Applied</p>
            <p style="margin:0; font-size:12px; color:var(--text-muted);">Oct 12, 10:30 AM</p>
          </div>
          <div style="margin-bottom:24px; position:relative;">
            <div style="position:absolute; left:-27px; top:4px; width:12px; height:12px; background:var(--accent); border-radius:50%; box-shadow: 0 0 0 4px var(--bg);"></div>
            <p style="margin:0; font-weight:600; font-size:14px;">Under Review</p>
            <p style="margin:0; font-size:12px; color:var(--text-muted);">Oct 13, 02:15 PM</p>
            <p style="margin:4px 0 0 0; font-size:13px; color:var(--text-secondary);">The hospital has viewed your profile.</p>
          </div>
          <div style="position:relative;">
            <div style="position:absolute; left:-27px; top:4px; width:12px; height:12px; background:var(--border); border-radius:50%; box-shadow: 0 0 0 4px var(--bg);"></div>
            <p style="margin:0; font-weight:600; font-size:14px; color:var(--text-muted);">Interview Schedule</p>
            <p style="margin:0; font-size:12px; color:var(--text-muted);">Pending</p>
          </div>
        </div>
      </div>
    </div>
  `,

  locums: (type) => `
    <div class="screen">
      <div class="header-app" style="justify-content: space-between; background: #F4F7FA;">
        <div class="header-select" onclick="toggleJobType()">
          Locum Jobs
        </div>
        <div style="display:flex; gap:12px;">
           <div class="header-action" style="background: white; border:1px solid var(--border);">
            <img src="assets/icons/ic_heart.svg" style="width:20px; color: #EF4444;" />
          </div>
          <div class="header-action" style="background: white; border:1px solid var(--border);">
            <img src="assets/icons/ic_notifs_badge.svg" style="width:20px;" />
          </div>
        </div>
      </div>
      
      <div class="screen-content" style="padding-top:12px; background: #E9F0F7;">
        <div class="search-summary">
          <div style="display:flex; align-items:center; gap:12px;">
            <div style="width:40px; height:40px; background:#F1F5F9; border-radius:12px; display:flex; align-items:center; justify-content:center; color:var(--brand);">
              <img src="assets/icons/ic_work.svg" style="width:20px;" />
            </div>
            <div>
              <p style="margin:0; font-size:11px; color:var(--text-muted); font-weight:600; text-transform:uppercase;">Showing Locums for</p>
              <p style="margin:0; font-weight:700; font-size:14px;">MD Pulmonary Medicine</p>
            </div>
          </div>
          <button class="btn btn-secondary btn-compact" style="padding:8px 16px; font-size:12px; font-weight:700; border-radius:10px;">Change</button>
        </div>

        <div class="flex-between" style="margin-bottom:16px; padding:0 4px;">
          <h2 style="margin:0; font-size:16px; color: var(--text-primary);">Available Locums (3)</h2>
          <div style="display:flex; gap:16px;">
            <div style="display:flex; align-items:center; gap:6px; font-size:13px; font-weight:700; color:var(--text-secondary);">
              Sort <img src="assets/icons/ic_sort.svg" style="width:16px;" />
            </div>
            <div style="display:flex; align-items:center; gap:6px; font-size:13px; font-weight:700; color:var(--text-secondary);">
              Filter <img src="assets/icons/ic_filter.svg" style="width:16px;" />
            </div>
          </div>
        </div>

        ${[
      { title: "ER Physician - 24h Shift", hospital: "General Hospital", loc: "Kochi", badge: "Immediate", brandIcon: "assets/icons/ic_hospital.svg" },
      { title: "ICU Night Coverage", hospital: "City Clinic", loc: "Kochi", badge: "High Payout", brandIcon: "assets/icons/ic_hospital.svg" }
    ].map((job, idx) => `
          <div class="card-grid animate-fade-in" style="animation-delay: ${idx * 0.1}s;" onclick="navigate('job_detail_verified')">
            <div class="heart-float" onclick="event.stopPropagation();">
              <img src="assets/icons/ic_heart.svg" />
            </div>

            <div class="card-row-top">
              <div class="logo-frame">
                <img src="${job.brandIcon}" style="width:100%;" />
              </div>
              <div class="top-metadata">
                <div class="institution-type">${job.hospital}</div>
                <div class="location-tag">
                  <img src="assets/icons/ic_location.svg" style="width:12px;" />
                  ${job.loc}
                </div>
              </div>
            </div>
            
            <div class="card-row-mid" style="padding-bottom: 8px;">
              <h3 class="post-name">${job.title}</h3>
              <div style="display:flex; gap:8px; margin-top:8px;">
                <span class="badge" style="background: #F1F5F9; color: var(--text-secondary); border:none; font-size:9px; padding:2px 8px;">Locum</span>
                <span class="badge" style="background: #FFF7ED; color: #C2410C; border:none; font-size:9px; padding:2px 8px;">${job.badge}</span>
              </div>
            </div>
            
            <div class="action-block-row">
              <div class="action-block-view">
                Expand View
              </div>
            </div>
          </div>
        `).join('')}
      </div>
      ${bottomNav('work')}
    </div>
  `,

  locum_detail: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">←</button>
        <h2 class="header-title">Shift Details</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="screen-content">
        <h1>ER Night Shift</h1>
        <p style="margin-bottom:4px; font-weight:600;">St. Mary's ER</p>
        <p style="font-size:13px;">Oct 24 - Oct 25 • 8 PM - 8 AM</p>

        <div class="card" style="margin-top:12px;">
          <h3 style="font-size:15px; margin-bottom:8px;">Payout</h3>
          <p style="color:var(--success); font-weight:600; margin-bottom:0;">₹8,000 per shift</p>
        </div>

        <h3>Shift Details</h3>
        <p style="font-size:14px;">Required for ER coverage. Must have valid registration and experience in acute care.</p>
        
        <button class="btn btn-primary mt-auto" onclick="navigate('apply_success')">Apply for Shift</button>
      </div>
    </div>
  `,

  notifications: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">
          <img src="assets/icons/ic_back.svg" style="width:var(--ic-md);" />
        </button>
        <h2 class="header-title">Notifications</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="screen-content">
        <div class="list-item">
          <div style="width:40px; height:40px; background:var(--bg-subtle); border-radius:50%; display:flex; align-items:center; justify-content:center; color:var(--success);">
            <img src="assets/icons/ic_verified.svg" style="width:var(--ic-md);" />
          </div>
          <div style="flex:1;">
            <p style="margin:0; font-weight:600; font-size:14px;">Application Viewed</p>
            <p style="margin:0; font-size:12px; color:var(--text-muted);">Multispecialty Hospital viewed your profile.</p>
          </div>
        </div>

        <div class="list-item">
          <div style="width:40px; height:40px; background:var(--bg-subtle); border-radius:50%; display:flex; align-items:center; justify-content:center; color:var(--accent);">
            <img src="assets/icons/ic_apps.svg" style="width:var(--ic-md);" />
          </div>
          <div style="flex:1;">
            <p style="margin:0; font-weight:600; font-size:14px;">New Job Match</p>
            <p style="margin:0; font-size:12px; color:var(--text-muted);">New Pulmonologist opening in your area.</p>
          </div>
        </div>

        <button class="btn btn-ghost mt-auto" onclick="navigate('notif_settings')">Notification Settings</button>
      </div>
    </div>
  `,

  notif_settings: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">←</button>
        <h2 class="header-title">Notification Settings</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="screen-content">
        <div class="flex-between list-item">
          <span>Job Alerts</span>
          <div style="width:40px; height:20px; background:var(--accent); border-radius:10px;"></div>
        </div>
        <div class="flex-between list-item">
          <span>Application Updates</span>
          <div style="width:40px; height:20px; background:var(--accent); border-radius:10px;"></div>
        </div>
        <div class="flex-between list-item">
          <span>Marketing Emails</span>
          <div style="width:40px; height:20px; background:var(--border); border-radius:10px;"></div>
        </div>
      </div>
    </div>
  `,

  filters: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">←</button>
        <h2 class="header-title">Filters</h2>
        <div class="badge badge-info" style="cursor:pointer;" onclick="goBack()">Done</div>
      </div>
      
      <div class="screen-content">
        <div class="input-group">
          <label class="input-label">Location</label>
          <input type="text" placeholder="e.g. Kochi, Kerala" class="input" />
        </div>

        <label class="input-label">Job Type</label>
        <div style="display:flex; gap:8px; margin-bottom:20px;">
          <div class="badge badge-info">Permanent</div>
          <div class="badge" style="background:var(--border);">Locum</div>
        </div>

        <div class="input-group">
          <label class="input-label">Specialty</label>
          <select class="input">
            <option>All Specialties</option>
            <option>Pulmonology</option>
            <option>General Medicine</option>
          </select>
        </div>

        <button class="btn btn-primary mt-auto" onclick="goBack()">Apply Filters</button>
      </div>
    </div>
  `,

  profile_overview: (type) => `
    <div class="screen">
      <div class="header-app">
        <h2 class="header-title">Profile</h2>
        <div class="header-action" onclick="navigate('settings')">
          <img src="assets/icons/ic_settings.svg" style="width:var(--ic-md);" />
        </div>
      </div>
      
      <div class="screen-content">
        <div class="card text-center" style="padding: 24px;">
          <div style="width:80px; height:80px; background:var(--accent); border-radius:100%; margin:0 auto 16px; display:flex; align-items:center; justify-content:center; font-size:32px; font-weight:var(--fw-bold); border: 2px solid var(--border); color: white; box-shadow:0 0 0 4px var(--bg);">JD</div>
          <h2 style="margin-bottom:4px;">Dr. Jane Doe</h2>
          <p style="font-size:var(--fs-body); color:var(--text-muted); margin-bottom:16px;">MD Pulmonology • 5y Exp</p>
          <div class="badge badge-success">Verified Profile</div>
        </div>

        <div class="card" style="padding: 0; overflow: hidden;">
          <div class="list-item" style="padding: 16px 20px;" onclick="navigate('personal_info')">
            <div style="flex:1;">
              <p style="margin:0; font-weight:600;">Personal Information</p>
              <p style="margin:0; font-size:12px; color:var(--text-muted);">Name, Email, Mobile</p>
            </div>
            <span>
              <img src="assets/icons/ic_back.svg" style="width:var(--ic-sm); transform: rotate(180deg); opacity:0.3;" />
            </span>
          </div>

          <div class="list-item" style="padding: 16px 20px;" onclick="navigate('qualifications_list')">
            <div style="flex:1;">
              <p style="margin:0; font-weight:600;">Qualifications & Education</p>
              <p style="margin:0; font-size:12px; color:var(--text-muted);">MBBS, MD, Specialization</p>
            </div>
            <span>
              <img src="assets/icons/ic_back.svg" style="width:var(--ic-sm); transform: rotate(180deg); opacity:0.3;" />
            </span>
          </div>

          <div class="list-item" style="padding: 16px 20px;" onclick="navigate('employment_history')">
            <div style="flex:1;">
              <p style="margin:0; font-weight:600;">Employment History</p>
              <p style="margin:0; font-size:12px; color:var(--text-muted);">Past hospitals and clinics</p>
            </div>
            <span>
              <img src="assets/icons/ic_back.svg" style="width:var(--ic-sm); transform: rotate(180deg); opacity:0.3;" />
            </span>
          </div>
        </div>
      </div>
      ${bottomNav('profile')}
    </div>
  `,

  notifications: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">
          <img src="assets/icons/ic_back.svg" style="width:var(--ic-md);" />
        </button>
        <h2 class="header-title">Notifications</h2>
        <div style="width:36px;"></div>
      </div>
      
      <div class="screen-content">
        <div class="list-item">
          <div style="width:40px; height:40px; background:rgba(16,185,129,0.1); border-radius:50%; display:flex; align-items:center; justify-content:center; color:var(--success); border: 1px solid rgba(16,185,129,0.2);">✔️</div>
          <div style="flex:1;">
            <p style="margin:0; font-weight:600; font-size:14px;">Application Viewed</p>
            <p style="margin:0; font-size:12px; color:var(--text-muted);">Multispecialty Hospital viewed your profile.</p>
          </div>
        </div>

        <div class="list-item">
          <div style="width:40px; height:40px; background:rgba(28,123,224,0.1); border-radius:50%; display:flex; align-items:center; justify-content:center; color:var(--accent); border: 1px solid rgba(28,123,224,0.2);">💼</div>
          <div style="flex:1;">
            <p style="margin:0; font-weight:600; font-size:14px;">New Job Match</p>
            <p style="margin:0; font-size:12px; color:var(--text-muted);">New Pulmonologist opening in your area.</p>
          </div>
        </div>
      </div>
      ${bottomNav('notifs')}
    </div>
  `,

  personal_info: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">←</button>
        <h2 class="header-title">Personal Info</h2>
        <div class="badge badge-info" style="cursor:pointer;" onclick="goBack()">Save</div>
      </div>
      <div class="screen-content">
        <div class="input-group">
          <label class="input-label">Full Name</label>
          <input type="text" value="Dr. Jane Doe" class="input" />
        </div>
        
        <div class="input-group">
          <label class="input-label">Email Address</label>
          <input type="email" value="jane.doe@example.com" class="input" />
        </div>

        <div class="input-group">
          <label class="input-label">Mobile Number</label>
          <input type="tel" value="+91 98765 43210" class="input" readonly />
        </div>
      </div>
    </div>
  `,

  qualifications_list: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">
          <img src="assets/icons/ic_back.svg" style="width:var(--ic-md);" />
        </button>
        <h2 class="header-title">Qualifications</h2>
        <div class="header-action" style="cursor:pointer;">
          <img src="assets/icons/ic_add.svg" style="width:var(--ic-md);" />
        </div>
      </div>
      <div class="screen-content">
        <div class="card">
          <h3 style="margin-bottom:4px;">MD Pulmonology</h3>
          <p style="font-size:13px; margin-bottom:8px;">PGIMER Chandigarh</p>
          <p style="font-size:12px; color:var(--text-muted);">2018 - 2021</p>
        </div>

        <div class="card">
          <h3 style="margin-bottom:4px;">MBBS</h3>
          <p style="font-size:13px; margin-bottom:8px;">AIIMS Delhi</p>
          <p style="font-size:12px; color:var(--text-muted);">2012 - 2017</p>
        </div>
      </div>
    </div>
  `,

  employment_history: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">
          <img src="assets/icons/ic_back.svg" style="width:var(--ic-md);" />
        </button>
        <h2 class="header-title">Employment</h2>
        <div class="header-action" style="cursor:pointer;">
          <img src="assets/icons/ic_add.svg" style="width:var(--ic-md);" />
        </div>
      </div>
      <div class="screen-content">
        <div class="card">
          <h3 style="margin-bottom:4px;">Senior Consultant</h3>
          <p style="font-size:13px; margin-bottom:8px;">City Hospital, Kochi</p>
          <p style="font-size:12px; color:var(--text-muted);">Jan 2022 - Present</p>
        </div>

        <div class="card">
          <h3 style="margin-bottom:4px;">Junior Resident</h3>
          <p style="font-size:13px; margin-bottom:8px;">Apollo Hospitals, Chennai</p>
          <p style="font-size:12px; color:var(--text-muted);">Aug 2021 - Dec 2021</p>
        </div>
      </div>
    </div>
  `,

  profile_completeness: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">
          <img src="assets/icons/ic_back.svg" style="width:var(--ic-md);" />
        </button>
        <h2 class="header-title">Completeness</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="screen-content">
        <div class="card text-center" style="padding:32px 20px;">
          <div style="font-size:48px; font-weight:700; color:var(--accent); margin-bottom:12px;">85%</div>
          <p style="margin:0;">Almost there, Dr. Jane!</p>
        </div>

        <h3 style="margin-top:24px;">Missing Sections</h3>
        <div class="list-item">
          <div style="width:24px; height:24px; border:2px solid var(--border); border-radius:50%; margin-right:12px;"></div>
          <span style="flex:1;">Research & Publications</span>
          <span style="color:var(--accent);">+10%</span>
        </div>
        <div class="list-item">
          <div style="width:24px; height:24px; border:2px solid var(--border); border-radius:50%; margin-right:12px;"></div>
          <span style="flex:1;">Skills & Achievements</span>
          <span style="color:var(--accent);">+5%</span>
        </div>

        <button class="btn btn-primary mt-auto" onclick="navigate('research_publications')">Add Research</button>
      </div>
    </div>
  `,

  research_publications: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">
          <img src="assets/icons/ic_back.svg" style="width:var(--ic-md);" />
        </button>
        <h2 class="header-title">Research</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="screen-content">
        <p>Add your medical research or publications</p>
        
        <div class="input-group">
          <label class="input-label">Title</label>
          <input type="text" placeholder="e.g. Study on COPD in rural area" class="input" />
        </div>
        
        <div class="input-group">
          <label class="input-label">Journal / Publisher</label>
          <input type="text" placeholder="e.g. Lancet Medical Journal" class="input" />
        </div>

        <button class="btn btn-primary mt-auto" onclick="goBack()">Add Publication</button>
      </div>
    </div>
  `,

  settings: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">
          <img src="assets/icons/ic_back.svg" style="width:var(--ic-md);" />
        </button>
        <h2 class="header-title">Settings</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="screen-content">
        <div class="list-item" onclick="navigate('help_support')">
          <span>Help & Support</span>
          <span>
            <img src="assets/icons/ic_back.svg" style="width:var(--ic-sm); transform: rotate(180deg); opacity:0.3;" />
          </span>
        </div>
        <div class="list-item" onclick="navigate('faqs')">
          <span>FAQs</span>
          <span>
            <img src="assets/icons/ic_back.svg" style="width:var(--ic-sm); transform: rotate(180deg); opacity:0.3;" />
          </span>
        </div>
        <div class="list-item" onclick="navigate('feedback')">
          <span>Feedback / Suggest Feature</span>
          <span>
            <img src="assets/icons/ic_back.svg" style="width:var(--ic-sm); transform: rotate(180deg); opacity:0.3;" />
          </span>
        </div>
        <div class="list-item" onclick="navigate('about')">
          <span>About Zerotonin</span>
          <span>
            <img src="assets/icons/ic_back.svg" style="width:var(--ic-sm); transform: rotate(180deg); opacity:0.3;" />
          </span>
        </div>
        
        <div class="list-item" style="margin-top:24px;" onclick="navigate('welcome')">
          <span style="color:var(--danger);">Logout</span>
        </div>
        
        <div class="text-center" style="margin-top:40px;">
          <p style="font-size:12px; color:var(--text-muted);">Zerotonin v1.0.4 (Beta)</p>
          <p style="font-size:12px; color:var(--danger);" onclick="navigate('delete_account')">Delete Account</p>
        </div>
      </div>
    </div>
  `,

  help_support: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">
          <img src="assets/icons/ic_back.svg" style="width:var(--ic-md);" />
        </button>
        <h2 class="header-title">Support</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="screen-content">
        <p>How can we help you today?</p>
        
        <div class="card">
          <h3>Chat with us</h3>
          <p style="font-size:13px; margin:0;">Typical response time: < 2h</p>
        </div>
        
        <div class="card">
          <h3>Email Support</h3>
          <p style="font-size:13px; margin:0;">support@zerotonin.com</p>
        </div>

        <button class="btn btn-primary mt-auto">Start New Chat</button>
      </div>
    </div>
  `,

  faqs: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">
          <img src="assets/icons/ic_back.svg" style="width:var(--ic-md);" />
        </button>
        <h2 class="header-title">FAQs</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="screen-content">
        <div class="list-item">
          <p style="margin:0; font-weight:600; font-size:14px;">How is verification done?</p>
          <span style="margin-left:auto; color:var(--text-muted);">+</span>
        </div>
        <div class="list-item">
          <p style="margin:0; font-weight:600; font-size:14px;">Are my documents safe?</p>
          <span style="margin-left:auto; color:var(--text-muted);">+</span>
        </div>
        <div class="list-item">
          <p style="margin:0; font-weight:600; font-size:14px;">How to apply for locums?</p>
          <span style="margin-left:auto; color:var(--text-muted);">+</span>
        </div>
      </div>
    </div>
  `,

  feedback: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">
          <img src="assets/icons/ic_back.svg" style="width:var(--ic-md);" />
        </button>
        <h2 class="header-title">Feedback</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="screen-content">
        <p>Help us improve Zerotonin</p>
        
        <textarea class="input" style="height:150px; resize:none;" placeholder="Your suggestions or issues..."></textarea>
        
        <button class="btn btn-primary mt-auto" onclick="goBack()">Submit Feedback</button>
      </div>
    </div>
  `,

  about: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">
          <img src="assets/icons/ic_back.svg" style="width:var(--ic-md);" />
        </button>
        <h2 class="header-title">About</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="screen-content text-center">
        <div style="margin-top:20px;">
          <img src="${currentLogo}" style="height:60px; margin-bottom:20px;" />
          <h1>Zerotonin</h1>
          <p>Medical Career Infrastructure</p>
          <p style="font-size:13px; margin-top:24px; color:var(--text-secondary); line-height:1.6;">Zerotonin is a public-service–grade platform built to solve the challenges in the medical workforce ecosystem. Our mission is to provide doctors with the tools they need to manage their careers effectively.</p>
        </div>
      </div>
    </div>
  `,

  delete_account: (type) => `
    <div class="screen">
      <div class="header-app">
        <button class="back-btn" onclick="goBack()">
          <img src="assets/icons/ic_back.svg" style="width:var(--ic-md);" />
        </button>
        <h2 class="header-title">Delete Account</h2>
        <div style="width:36px;"></div>
      </div>
      <div class="screen-content">
        <p style="color:var(--danger); font-weight:600;">Warning: This action is permanent.</p>
        <p style="font-size:13px; color:var(--text-secondary);">All your applications, documents, and profile data will be permanently removed from our servers.</p>
        
        <div class="input-group" style="margin-top:24px;">
          <label class="input-label">Type "DELETE" to confirm</label>
          <input type="text" placeholder="DELETE" class="input" />
        </div>

        <button class="btn btn-primary mt-auto" style="background:var(--danger); font-weight:700;" onclick="navigate('welcome')">Permanently Delete Account</button>
      </div>
    </div>
  `,
};

function render() {
  const animationClass = isGoingBack ? "animate-slide-out" : "animate-slide-in";

  const getScreenContent = (type) => {
    if (isLoading) return skeletonTemplate;
    const activeMapping = {
      'jobs': 'home',
      'applications_list': 'apps',
      'notifications': 'notifs',
      'profile_overview': 'profile'
    };
    const activeTab = activeMapping[currentScreen] || '';

    const content = screens[currentScreen] ? screens[currentScreen](type) : `<div>Screen not found: ${currentScreen}</div>`;
    return content;
  };

  const toggleJobType = () => {
    if (currentScreen === 'jobs') {
      navigate('locums');
    } else {
      navigate('jobs');
    }
  };

  const updateDevice = (device, type) => {
    if (!device) return;
    device.innerHTML = getScreenContent(type);
    const screenEl = device.querySelector('.screen');
    if (screenEl) {
      requestAnimationFrame(() => {
        screenEl.classList.add(animationClass);
      });
    }
  };

  // Detect and update available containers
  const phone = document.getElementById("phone");
  const tablet = document.getElementById("tablet");
  const appView = document.getElementById("app-view");

  if (phone) updateDevice(phone, "phone");
  if (tablet) updateDevice(tablet, "tablet");
  if (appView) updateDevice(appView, "standalone");

  const backButtons = document.querySelectorAll(".back-btn");
  backButtons.forEach(btn => {
    btn.disabled = historyStack.length === 0;
  });
}

render();
