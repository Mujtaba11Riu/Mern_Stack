// src/data/posts.js

export const posts = [
  {
    id: "setup-visual-studio-sql",
    title: "Setting Up Visual Studio & SQL Server for Beginners",
    category: "tutorial",
    excerpt: "Complete step-by-step guide to install Visual Studio and SQL Server, configure authentication",
    pinned: false,
    date: "2026-04-23",
 content: `<p>As a cybersecurity student and developer, building applications that talk to a database is a must-have skill...</p>

<h2>🔧 Part 1: Installing SQL Server & SSMS</h2>
<ul>
  <li><strong>Download SQL Server 2025 Developer Edition</strong> (free, full-featured).</li>
  <li>Run the installer → choose <strong>Basic</strong> installation.</li>
  <li>Download <strong>SSMS</strong> from Microsoft and install it.</li>
</ul>
<div class="note-box">
  💡 <strong>Tip:</strong> The Developer Edition is perfect for students.
</div>

<h2>⚙️ Part 2: Configuring SQL Server for Development</h2>
<ol>
  <li>Open SSMS and connect using Windows Authentication.</li>
  <li>Enable <strong>SQL Server and Windows Authentication mode</strong>.</li>
  <li>Set up <code class="inline-code">sa</code> account with a strong password.</li>
</ol>

<h2>🗄️ Part 3: Creating Your Database & Table</h2>
<pre><code>CREATE DATABASE SM;
GO
USE SM;
CREATE TABLE Users (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(100),
    Email NVARCHAR(100),
    Password NVARCHAR(100)
);</code></pre>

<h2>💻 Part 4: Building the Registration Form in C#</h2>
<p>We'll use a Windows Forms App (.NET Framework)...</p>
<pre><code>string connString = "Data Source=localhost;Initial Catalog=SM;User ID=sa;Password=MalTrack@123;";
string query = "INSERT INTO Users (Name, Email, Password) VALUES (@name, @email, @pass)";</code></pre>

<div class="note-box">
  ✅ <strong>Why this matters:</strong> This simple registration form proves that your C# app can talk to SQL Server.
</div>

<h2>🔐 Security Notes for Real Projects</h2>
<ul>
  <li><strong>Never store plain-text passwords.</strong> Use hashing (bcrypt, SHA256 with salt).</li>
  <li><strong>Always use parameterized queries</strong> to prevent SQL injection.</li>
</ul>

<h2>📌 What's Next?</h2>
<p>With your environment ready, you can now build the complete <strong>MalTrack</strong> project...</p>`
  
  },
  {
    id: "keylogger-detector",
    title: "Keylogger Detector Tool",
    category: "project",
    excerpt: "Real time keylogger detection using process scanning, keyword analysis, and Windows hook monitoring. Includes fake simulator for ethical testing.",
    pinned: false,
    date: "2026-04-27",
    content: `<p><strong>Keylogger Detector Tool</strong> is a desktop security application designed to detect and terminate malicious keyloggers on Windows systems in real time...</p>

<div class="summary-box">
  <strong><i class="fas fa-microchip"></i> Key capabilities</strong>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px,1fr)); gap: 0.8rem; margin-top: 1rem;">
    <div><i class="fas fa-search"></i> Real‑time process enumeration (psutil)</div>
    <div><i class="fas fa-skull-crosswalk"></i> Automatic threat flagging (25+ known names)</div>
    <div><i class="fas fa-keyboard"></i> Global keyboard hook & DLL inspection (ctypes)</div>
    <div><i class="fas fa-trash-alt"></i> One‑click termination of suspicious processes</div>
    <div><i class="fas fa-robot"></i> Built‑in Fake Keylogger Simulator for safe demos</div>
    <div><i class="fas fa-file-alt"></i> Persistent threat logging (threat_log.txt)</div>
    <div><i class="fas fa-filter"></i> Live search filter & whitelist management</div>
    <div><i class="fas fa-sync-alt"></i> Optional auto‑scan every 30 seconds</div>
  </div>
</div>

<h2>Detection Methodology — Three Layered Defense</h2>
<p>The tool uses a multi‑stage heuristic approach...</p>
<ul>
  <li><strong>Layer 1 – Known executable names</strong> : Built‑in signature list...</li>
  <li><strong>Layer 2 – Keyword scanning</strong> : Process name and command line...</li>
  <li><strong>Layer 3 – Hook / DLL injection check</strong> : Using Windows API...</li>
</ul>

<h2>Architecture & Technologies</h2>
<p>The project is written in <strong>Python 3.10+</strong>...</p>

<h2>Fake Keylogger Simulator – Ethical Testing</h2>
<p>To demonstrate detection capabilities...</p>

<h2>Installation & Usage Guide</h2>
<pre><code>pip install psutil
git clone https://github.com/Mujtaba11Riu/Project-of-Software-Engineering-Keylogger-Detector-Tool.git
python keylogger_detector.py</code></pre>

<div class="alert alert-success" style="background:rgba(0,255,136,0.05); border-left-color:#00ff88; padding:1.2rem; border-radius:16px;">
  <i class="fas fa-lightbulb"></i> <strong>Final Remarks</strong><br>
  The Keylogger Detector Tool transforms a theoretical assignment into a functional security utility.
</div>

<hr>
<div style="text-align:center; margin:2rem 0 1rem 0;">
  <a href="https://github.com/Mujtaba11Riu/Project-of-Software-Engineering-Keylogger-Detector-Tool" target="_blank" class="github-btn" style="font-size:1.1rem; padding:0.75rem 1.8rem;">
    <i class="fab fa-github"></i> View Source Code on GitHub
  </a>
</div>`
  },
  {
    id: "security-threat-analyzer",
    title: "Security Threat Analyzer",
    category: "project",
    excerpt: "Automated STRIDE/DREAD threat modeling with live CVE data. Turn security risks into actionable insights.",
    pinned: false,
    date: "2026-04-28",
   content: `<p>During my 4th semester end project at <strong>Riphah International University</strong>, I developed a security desktop application that brings industry‑grade threat modeling to your fingertips...</p>

<div class="alert alert-success">
  <strong>🚀 Project Goal</strong><br>
  To create a centralized, easy‑to‑use threat modeler that helps security analysts and students quickly visualize potential risks.
</div>

<h2>Project Architecture Overview</h2>
<p>The application follows a modular, layered architecture...</p>

<div class="summary-box">
  <strong>⚙️ Core Modules</strong>
  <div class="summary-grid">
    <div>🔄 <strong>STRIDE Analyzer</strong>: Maps services to threat types.</div>
    <div>📊 <strong>DREAD Scorer</strong>: Quantifies risk with damage, reproducibility, etc.</div>
    <div>🌐 <strong>CVE Lookup</strong>: Fetches real‑world vulnerability intelligence via NIST NVD API.</div>
    <div>📄 <strong>Report Generator</strong>: Exports professional PDF reports.</div>
  </div>
</div>

<h2>STRIDE Threat Analysis Engine</h2>
<p>The STRIDE module lets users select active services...</p>
<pre><code>def analyze(self, services, has_auth, has_encryption):
    # Step 1: Check each selected service against threat rules
    ...</code></pre>

<h2>DREAD Scoring: Quantifying the Risk</h2>
<p>Once threats are identified, the DREAD Scorer steps in...</p>

<h2>Real‑World Context via CVE Lookup</h2>
<p>The CVE module connects to the <strong>NIST National Vulnerability Database (NVD)</strong>...</p>

<h2>Interactive GUI with Custom Branding</h2>
<p>The front end uses <strong>Tkinter</strong>, providing a clean, dual‑panel interface...</p>

<div class="learning-grid">
  <div class="learning-card">
    <strong>🎓 Key Takeaways</strong>
    <p>✓ Deep understanding of STRIDE & DREAD threat modeling<br>✓ Practical API integration (NIST NVD)<br>✓ Multithreading in Tkinter<br>✓ Caching strategies</p>
  </div>
  <div class="learning-card">
    <strong>🔧 Tech Stack</strong>
    <p>Python 3.x | Tkinter | Requests | ReportLab | Pillow | JSON</p>
  </div>
</div>

<h2>Conclusion & Future Plans</h2>
<p>What started as a senior project has evolved into a reusable asset...</p>

<footer class="footer">
  <p><a href="https://github.com/Mujtaba11Riu/Operating-System-Project/tree/main/security_threat_analyzer" target="_blank" style="color:#00ffff;">View Project on GitHub →</a></p>
</footer>`
  
  },
  {
    id: "auth-bypass",
    title: "Authentication Bypass (SQLi)",
    category: "project",
    excerpt: "How attackers bypass login using SQL injection and how to prevent it.",
    pinned: true,   // ye wala pin hoga
    date: "2026-04-20",
    content: "<p>Authentication bypass detailed content...</p>"
  },
  {
    id: "xss-lab",
    title: "XSS Lab – Steal Session Cookies (Dummy)",
    category: "lab",
    excerpt: "Interactive lab demonstrating reflected and stored XSS attacks.",
    pinned: false,
    date: "2026-04-25",
    content: "<p>Lab content...</p>"
  },
  {
    id: "ctf-web-challenge",
    title: "CTF 2025 – Web Challenge Writeup (Dummy)",
    category: "ctf",
    excerpt: "Step-by-step solution for a web CTF challenge (JWT bypass).",
    pinned: false,
    date: "2026-04-26",
    content: "<p>CTF writeup content...</p>"
  },
  {
    id: "portswigger-sqli",
    title: "PortSwigger Labs: SQLi Union Attack (Dummy)",
    category: "lab",
    excerpt: "Walkthrough of SQL injection union attack on a vulnerable web app.",
    pinned: false,
    date: "2026-04-24",
    content: "<p>PortSwigger lab content...</p>"
  },
  {
    id: "malware-analysis",
    title: "Malware Analysis 101 (Dummy)",
    category: "project",
    excerpt: "Basic static and dynamic analysis of a Windows trojan.",
    pinned: false,
    date: "2026-04-22",
    content: "<p>Malware analysis content...</p>"
  },
  {
    id: "htb-writeup",
    title: "HackTheBox – Machine Writeup (Dummy)",
    category: "ctf",
    excerpt: "Rooting a Linux machine using privilege escalation techniques.",
    pinned: false,
    date: "2026-04-21",
    content: "<p>HTB writeup content...</p>"
  }
];