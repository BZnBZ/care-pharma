//=
//CARE PHARMA-article.js
//Reads URL, displays correct article
//=
//-ARTICLE DATABASE-
//This is where your articles live for now.
//Later this will come from a real database.
const articleData = {
    'hero':{
        id: 'hero',
        category:'News',
        title:'Crisis Rocking FDA as Vinay Prasad Makes Second Exit',
        author:'Emmanuel Etim',
        role:'Editor, Care Pharma',
        date:'March 2026',
        readTime:'4 min read',
            content: `
             <p>Vinay Prasad is leaving the FDA for the second time, as confirmed 
          by an FDA spokesperson — raising fresh questions about leadership 
          stability within the agency's drug evaluation division.</p>
    
          <h2>Background</h2>
          <p>Prasad, a prominent hematologist-oncologist and prolific medical 
          commentator, had joined the FDA in a senior advisory capacity amid 
          considerable attention from the medical community. His departure marks 
          the second time he has exited the agency under circumstances that have 
          drawn public scrutiny.</p>
    
          <h2>What This Means for Drug Evaluation</h2>
          <p>The FDA's drug evaluation processes depend heavily on consistent 
          scientific leadership. Instability at senior levels can affect the 
          pace and consistency of approval decisions — particularly for 
          oncology drugs where Prasad has been a vocal critic of accelerated 
          approval pathways.</p>
    
          <h2>Reactions from the Medical Community</h2>
          <p>Responses from healthcare professionals have been mixed. Some 
          welcome the departure citing concerns about his public commentary 
          conflicting with the FDA's institutional communications standards. 
          Others view his exit as a loss of a critical independent voice 
          within the regulatory apparatus.</p>
    
          <p>Care Pharma will continue to monitor developments at the FDA 
          and their implications for drug approvals relevant to African 
          healthcare systems.</p>
        `
    },

    '1':{
        id: '1',
        category:'News',
        title:'FDA Approves New Alzheimer’s Drug',
        author:'Emmanuel Etim',
        role:'Editor, Care Pharma',
        date:'February 2026',
        readTime:'3 min read',
        content: `
             <p>The FDA has granted approval to a groundbreaking new drug targeting 
      amyloid plaques in Alzheimer's patients, marking a significant milestone 
      in neurological treatment and offering new hope to millions of patients 
      and their families worldwide.</p>

      <h2>How the Drug Works</h2>
      <p>The drug targets beta-amyloid plaques — protein deposits that 
      accumulate in the brains of Alzheimer's patients and are believed to 
      contribute to cognitive decline. By clearing these plaques, researchers 
      hope to slow the progression of the disease.</p>

      <h2>Clinical Trial Results</h2>
      <p>Phase III trials showed a statistically significant reduction in 
      cognitive decline compared to placebo over an 18-month period. The 
      trials enrolled over 1,800 patients across 12 countries.</p>

      <h2>Implications for African Healthcare</h2>
      <p>While the approval is a significant scientific milestone, access 
      in African healthcare systems remains a concern. The drug is expected 
      to carry a high price tag initially, and healthcare systems across 
      sub-Saharan Africa will need to plan for equitable access pathways.</p> `
    },

    '2':{
        id: '2',
        category:'Drug Reviews',
        title:'Tirzepatide 18-month Review',
        author:'Emmanuel Etim',
        role:'Editor, Care Pharma',
        date:'January 2026',
        readTime:'6 min read',
        content: `
              <p>After 18 months of real-world data, tirzepatide continues to 
      demonstrate superior outcomes in both glycemic control and weight 
      reduction compared to existing GLP-1 therapies — establishing itself 
      as a transformative agent in metabolic disease management.</p>

      <h2>Mechanism of Action</h2>
      <p>Tirzepatide is a dual GIP and GLP-1 receptor agonist — the first 
      of its class. Unlike traditional GLP-1 agonists like semaglutide, 
      it activates two incretin receptors simultaneously, producing 
      synergistic effects on insulin secretion and appetite regulation.</p>

      <h2>18-Month Real-World Outcomes</h2>
      <p>Real-world data from 11 clinical centres across three continents 
      shows average weight reduction of 18-22% from baseline — exceeding 
      results seen with semaglutide in head-to-head comparisons. Glycated 
      haemoglobin (HbA1c) reductions averaged 2.1 percentage points.</p>

      <h2>Safety Profile</h2>
      <p>The most common adverse effects remain gastrointestinal — nausea, 
      vomiting, and diarrhoea — particularly during dose escalation. 
      These are consistent with the GLP-1 class effect and typically 
      resolve within the first 4-8 weeks of treatment.</p>

      <h2>Verdict</h2>
      <p>Tirzepatide represents a genuine step-change in metabolic disease 
      pharmacotherapy. For patients with concurrent type 2 diabetes and 
      obesity, it offers superior efficacy to any existing approved agent. 
      Access and cost remain the primary barriers to widespread adoption.</p>
    `
  },

  '3': {
    id: '3',
    category: 'Clinical Trials',
    title: 'CRISPR Trial Shows 90% Success in Sickle Cell',
    author: 'Emmanuel Etim',
    role: 'Editor, Care Pharma',
    date: 'December 2025',
    readTime: '5 min read',
    content: `
      <p>Phase III results from a landmark CRISPR gene editing trial show 
      90% of sickle cell patients remaining symptom-free at the 12-month 
      follow-up mark — a result that could redefine the treatment landscape 
      for one of Africa's most prevalent genetic disorders.</p>

      <h2>About the Trial</h2>
      <p>The trial enrolled 210 patients across centres in the United States, 
      United Kingdom, and Nigeria — making it one of the first major gene 
      therapy trials with significant African representation. Patients 
      received a single infusion of CRISPR-edited autologous stem cells.</p>

      <h2>How CRISPR Gene Editing Works</h2>
      <p>CRISPR-Cas9 acts as molecular scissors — cutting DNA at precise 
      locations. In sickle cell disease, the edit reactivates foetal 
      haemoglobin production, which compensates for the defective adult 
      haemoglobin responsible for sickling.</p>

      <h2>Results at 12 Months</h2>
      <p>Of the 210 patients, 189 (90%) reported complete freedom from 
      vaso-occlusive crises at the 12-month mark. Haemoglobin levels 
      normalised in 94% of patients. No serious adverse events related 
      to the gene editing procedure were reported.</p>

      <h2>Significance for Nigeria</h2>
      <p>Nigeria carries the world's highest burden of sickle cell disease. 
      These results — combined with the inclusion of Nigerian trial sites — 
      represent a significant step toward making curative gene therapy 
      accessible on the continent.</p>
    `
  },

  '4': {
    id: '4',
    category: 'Guidelines',
    title: 'New Guidelines for Acute Pulmonary Embolism Care',
    author: 'Emmanuel Etim',
    role: 'Editor, Care Pharma',
    date: 'November 2025',
    readTime: '7 min read',
    content: `
      <p>The new guidelines on pulmonary embolism management introduce 
      updated recommendations on anticoagulation therapy, risk stratification, 
      and the role of catheter-directed thrombolysis in intermediate-high 
      risk patients — a landmark update for emergency and critical care 
      pharmacists across all care settings.</p>

      <h2>Risk Stratification Updates</h2>
      <p>The updated guidelines introduce a revised risk stratification 
      framework that moves beyond the traditional low/intermediate/high 
      classification. The new model incorporates right ventricular function, 
      biomarker profiles, and clinical trajectory to guide treatment intensity.</p>

      <h2>Anticoagulation Recommendations</h2>
      <p>Direct oral anticoagulants (DOACs) — particularly rivaroxaban 
      and apixaban — are now the preferred first-line agents for most 
      patients with acute PE, displacing low molecular weight heparin 
      as the historical standard in many settings.</p>

      <h2>Catheter-Directed Thrombolysis</h2>
      <p>For intermediate-high risk patients who deteriorate despite 
      anticoagulation, the guidelines now provide clearer criteria for 
      catheter-directed thrombolysis — a less invasive alternative to 
      systemic thrombolysis with a more favourable bleeding risk profile.</p>

      <h2>Implications for Nigerian Emergency Departments</h2>
      <p>The practical implementation of these guidelines in Nigerian 
      emergency departments requires consideration of resource availability. 
      DOAC accessibility and catheterisation laboratory capacity remain 
      limiting factors that guideline committees should address in 
      local adaptation documents.</p>

      <h2>Monitoring and Follow-up</h2>
      <p>The guidelines emphasise structured follow-up at 3 and 6 months 
      post-PE to screen for chronic thromboembolic pulmonary hypertension 
      — a serious long-term complication affecting approximately 3-4% 
      of PE survivors.</p>
    `
  }

};


// ── READ URL PARAMETER ──
function getUrlParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}


// ── BUILD THE ARTICLE PAGE ──
function buildArticlePage() {
  const id      = getUrlParam('id');
  const article = articleData[id];

  // Update page title
  if (article) {
    document.title = article.title + ' — Care Pharma';
  }

  // Build header
  const headerEl = document.getElementById('articleHeader');
  if (headerEl) {
    if (article) {
      headerEl.innerHTML = `
        <div class="article-header-inner">
          <span class="article-category-badge">${article.category}</span>
          <h1 class="article-main-title">${article.title}</h1>
          <div class="article-header-meta">
            <span>By ${article.author}</span>
            <span>${article.date}</span>
            <span>⏱ ${article.readTime}</span>
          </div>
        </div>
      `;
    } else {
      headerEl.innerHTML = `
        <div class="article-header-inner">
          <h1 class="article-main-title">Article Not Found</h1>
        </div>
      `;
    }
  }

  // Build content
  const contentEl = document.getElementById('articleContent');
  if (contentEl) {
    if (article) {
      contentEl.innerHTML = article.content;
    } else {
      contentEl.innerHTML = `
        <div class="not-found">
          <h2>This article could not be found</h2>
          <p>It may have been moved or deleted.</p>
          <a href="../index.html" class="read-btn" 
            style="display:inline-block;margin-top:1rem;">
            ← Back to Home
          </a>
        </div>
      `;
    }
  }
}

buildArticlePage();
