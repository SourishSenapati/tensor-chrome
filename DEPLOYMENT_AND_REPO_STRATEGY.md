# MONOLITH DYNAMICS — REPOSITORY, LICENSING, & DEPLOYMENT BLUEPRINT

## Executive Strategy for Portfolio Showcase, IP Protection, & Production Hosting
**Author**: Sourish Senapati  
**Target Audience**: Hiring Managers, CTOs, Enterprise Licensing Partners, Venture Capital Due Diligence

---

## 1. GitHub Repository Architecture & Naming Strategy

### A. Recommended Repository Name & Metadata
- **Repository Name**: `monolith-dynamics-heavy-industrial-suite` (or `monolith-paints-engineering-suite`)
- **Tagline / Short Description**:
  > *Enterprise Industry 4.0 SCADA, MES, & Physics-Informed Neural Networks (PINNs) Suite for Heavy Chemical & Coatings Manufacturing (Tested on 120,000 MT/yr Facility Data).*
- **Repository Topics / Tags**:
  `chemical-engineering`, `scada`, `manufacturing-execution-system`, `physics-informed-neural-networks`, `pinn`, `threejs`, `react`, `thermodynamics`, `kubelka-munk`, `industrial-automation`, `industry-4-0`

---

## 2. Handling the Internship Report vs IP Licensing

### A. Separation of IP & Academic/Internship Assets
1. **Software Codebase (100% Sourish Senapati IP)**:
   - Covered under [LICENSE.txt](file:///d:/PROJECT/berger%20paints/LICENSE.txt) & [LICENSE_COMMERCIAL.txt](file:///d:/PROJECT/berger%20paints/LICENSE_COMMERCIAL.txt).
   - Grants Personal Portfolio & Evaluation rights to prospective employers, but restricts uncompensated corporate extraction or unauthorized commercial deployment.
2. **Internship Report (`01_INTERNSHIP_REPORT/`)**:
   - **Public Repository Recommendation**: Include the report chapters, high-level process flowcharts, and math models.
   - **Redaction Protocol**: Ensure exact proprietary plant layout drawings, confidential raw material vendor pricing, or unreleased chemical formulas are generalized or masked (e.g. `Alkyd Resin Batch 402` instead of internal secret product codes).
   - Academic License ([LICENSE_ACADEMIC.txt](file:///d:/PROJECT/berger%20paints/LICENSE_ACADEMIC.txt)) protects academic research rights while enforcing citation.

---

## 3. Step-by-Step Deployment Blueprint

### A. Frontend & Interactive Pitch Deck Deployment (Vercel / Netlify)
The root directory contains [vercel.json](file:///d:/PROJECT/berger%20paints/vercel.json) pre-configured for instant zero-config static & SPA hosting.

1. **Option 1: Deploying via Vercel CLI (Recommended)**
   ```bash
   npm install -g vercel
   vercel login
   vercel --prod
   ```
2. **Option 2: GitHub Integration**
   - Push repository to GitHub.
   - Import repository into Vercel / Netlify dashboard.
   - Set Root Directory to `./`.
   - Access Points:
     - Master Portal: `https://your-app.vercel.app/`
     - Pitch Decks Portal: `https://your-app.vercel.app/04_PITCH_DECKS/index.html`
     - AeroTwin Spatial Twin: `https://your-app.vercel.app/02_SOFTWARE_PROJECTS/04_aerotwin_plant_designer/dist/index.html`

---

### B. Backend Gateway & Microservices Deployment (Render / Railway / AWS)
To deploy the live Node.js REST / WebSocket Gateway ([gateway/server.js](file:///d:/PROJECT/berger%20paints/gateway/server.js)):

1. **Deploying on Render / Railway**:
   - Environment Variables:
     - `GATEWAY_PORT`: `3000`
     - `ALLOWED_ORIGINS`: `https://your-app.vercel.app`
     - `GATEWAY_API_KEY`: `[YOUR_SECURE_API_KEY]`
   - Start Command: `node gateway/server.js`
2. **Health Check Endpoint**:
   - Verify `GET https://your-backend.onrender.com/api/health` returns `GATEWAY_ONLINE`.

---

## 4. Summary Checklist Before Public Push

1. [x] **License Files**: Verify `LICENSE.txt`, `LICENSE_COMMERCIAL.txt`, `LICENSE_ACADEMIC.txt` are in root.
2. [x] **Test Verification**: Execute `node run_master_tests.js` (Confirm 11/11 suites passed).
3. [x] **Red Team Hardening**: Rate limiting, API key guard, and security headers active in `gateway/server.js`.
4. [x] **Pitch Deck & ROI Portal**: Verify `04_PITCH_DECKS/index.html` loads with interactive financial models.
5. [ ] **Git Push**: Push code to GitHub repository `monolith-dynamics-heavy-industrial-suite`.
