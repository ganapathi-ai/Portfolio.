import re

with open('c:\\projects\\New_portfolio\\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Fix cert-highlights-grid
new_grid = '''        <div class="cert-highlights-grid">
          <div class="cert-highlight-card" id="cert-nptel">
            <div class="cert-card-thumb"><img src="assets/images/cert_iit_ropar_dl_1791097861655.jpg" alt="IIT Ropar Banner" loading="lazy" /></div>
            <div class="cert-highlight-card-body">
              <div class="cert-hl-badge top5">Top 5%</div>
              <div class="cert-hl-name">Deep Learning</div>
              <div class="cert-hl-issuer">IIT Ropar · NPTEL</div>
              <div class="cert-hl-score">Score: 24.16 / 25</div>
              <div class="cert-hl-date">Jul - Oct 2025</div>
            </div>
          </div>
          <div class="cert-highlight-card" id="cert-stanford-ml">
            <div class="cert-card-thumb"><img src="assets/images/cert_jhu_data_science_1791097873465.jpg" alt="Stanford ML Banner" loading="lazy" /></div>
            <div class="cert-highlight-card-body">
              <div class="cert-hl-badge">Completed</div>
              <div class="cert-hl-name">Supervised Machine Learning</div>
              <div class="cert-hl-issuer">DeepLearning.AI · Stanford</div>
              <div class="cert-hl-score">Regression &amp; Classification</div>
            </div>
          </div>
          <div class="cert-highlight-card" id="cert-aws-genai">
            <div class="cert-card-thumb"><img src="assets/images/cert_aws_genai_1791097899586.jpg" alt="AWS Banner" loading="lazy" /></div>
            <div class="cert-highlight-card-body">
              <div class="cert-hl-badge aws">AWS</div>
              <div class="cert-hl-name">Generative AI for Developers</div>
              <div class="cert-hl-issuer">Amazon Web Services · Coursera</div>
              <div class="cert-hl-score">Jul 2026</div>
              <a href="Certifications/Coursera Y1KAC8I1TJA5.pdf" target="_blank" rel="noopener" class="cert-verify-link">Verify ?</a>
            </div>
          </div>
          <div class="cert-highlight-card" id="cert-adira">
            <div class="cert-card-thumb"><img src="assets/images/cert_google_adira_1791097917367.jpg" alt="Google.org Banner" loading="lazy" /></div>
            <div class="cert-highlight-card-body">
              <div class="cert-hl-badge google-org">Google.org</div>
              <div class="cert-hl-name">AI for Digital Readiness (ADiRA)</div>
              <div class="cert-hl-issuer">DataLEADS · AVPN · Asian Dev. Bank</div>
              <div class="cert-hl-score">AI Opportunity Fund: Asia-Pacific</div>
            </div>
          </div>
        </div>'''

html = re.sub(r'<div class="cert-highlights-grid">.*?</div>\s*</div>\s*</div>\s*</section>', new_grid + '\n      </div>\n    </section>', html, flags=re.DOTALL)

with open('c:\\projects\\New_portfolio\\index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print("Restored cert highlights")
