// OxfordAQA International GCSE Computer Science 9210 — topic 3.6 Cyber security.
// Statements covered: 3.6.1 Cyber security threats, 3.6.2 Methods to detect and
// prevent cyber security threats.
//
// Every threat is paired with the control that answers it, because the exam asks
// for the pairing and a list of threats on its own earns half marks.
module.exports = {
  topicSlug: "cyber-security",
  title: "IGCSE Computer Science (OxfordAQA): Cyber security",
  html: `<h2>Cyber security</h2>
<p>Cyber security is the set of measures taken to protect systems, networks and data from attack, and the two statements in 3.6 ask for it in both directions: name the threats, then name the methods to detect and prevent them. That pairing is how the marks are awarded, so this note never lists a threat without the control that answers it. The threats here are social as often as technical — a phishing email needs no exploit at all — and the most common control in the whole topic is the least glamorous one: keep software patched, and make a copy of the data somewhere the attacker cannot reach. The worked example at the end is a small incident report, because that is the shape of the longer question.</p>

<h3>1. What makes a system vulnerable</h3>
<p>A vulnerability is a weakness that an attacker can use. Most of them come from one of four places: unpatched software, weak or reused credentials, a careless user, and a configuration that exposes something it should not.</p>
<ul>
  <li>Out-of-date software keeps a known flaw that the vendor has already fixed.</li>
  <li>Weak passwords and reused passwords turn one breach into many.</li>
  <li>Social engineering persuades a person to hand over access that no exploit could take.</li>
  <li>Default settings — an unchanged router password, an open port — are the easiest entry points.</li>
  <li>Insider threats come from someone with legitimate access, which is why access levels matter as much as firewalls.</li>
</ul>

<h3>2. Cyber security threats</h3>
<p>The specification's threat list is best learned as a set of mechanisms rather than as a set of names, because the exam describes a scenario and asks which threat it is.</p>
<ul>
  <li><strong>Malware</strong> is software written to cause harm: a virus attaches to a file, a worm spreads by itself across a network, a trojan disguises itself as useful software, and spyware records what the user does.</li>
  <li><strong>Ransomware</strong> encrypts the victim's files and demands payment for the key, which is why an offline backup is the only reliable answer.</li>
  <li><strong>Phishing</strong> is a fraudulent message that persuades the recipient to reveal credentials or open an attachment; <strong>spear phishing</strong> targets one person with detail that makes it convincing.</li>
  <li><strong>Social engineering</strong> is the same idea without the email: a phone call from "IT" asking for a password, or a tailgater following staff through a door.</li>
  <li><strong>Brute force</strong> tries every password; a <strong>dictionary attack</strong> tries common words first.</li>
  <li><strong>Denial of service</strong> floods a service with traffic so that legitimate users cannot reach it; a distributed denial of service uses many machines.</li>
  <li><strong>SQL injection</strong> puts SQL into an input field so that the query runs the attacker's code.</li>
  <li><strong>Man-in-the-middle</strong> intercepts traffic between two parties, which is what a rogue wireless access point is for.</li>
  <li><strong>Data interception</strong> and <strong>theft</strong> cover sniffing unencrypted traffic and simply stealing a laptop.</li>
</ul>

<h3>3. Detecting threats</h3>
<p>Detection is about noticing that something is wrong before the damage is complete. No single tool sees everything, which is why a security setup uses several.</p>
<ul>
  <li><strong>Anti-malware software</strong> scans files and running processes against known signatures and suspicious behaviour.</li>
  <li>A <strong>firewall</strong> logs and blocks traffic that does not match its rules, and its log is the first place to look after an incident.</li>
  <li><strong>Intrusion detection systems</strong> watch network traffic for patterns that match an attack.</li>
  <li><strong>Audit logs</strong> record who accessed what and when, which is how an insider is caught.</li>
  <li><strong>Penetration testing</strong> finds vulnerabilities deliberately, before an attacker does.</li>
  <li>Unusual behaviour — a login from a new country, a sudden spike in traffic — is what monitoring is for, and it needs a baseline to compare against.</li>
</ul>

<h3>4. Preventing threats: authentication and access</h3>
<p>Most prevention is about making the attacker prove something they cannot, and limiting what a stolen account can do.</p>
<ul>
  <li><strong>Strong passwords</strong>: length, a mix of character types, no dictionary words, and a different password for each account.</li>
  <li><strong>Two-factor authentication</strong> adds a code or a device, so a stolen password is not enough.</li>
  <li><strong>Biometrics</strong> — a fingerprint or a face — are convenient and hard to share, but cannot be changed once compromised.</li>
  <li><strong>Access levels</strong> give each user only the permissions the job needs, which limits the damage from a compromised account.</li>
  <li><strong>User education</strong> is the control that answers phishing and social engineering, and it is the one that costs least.</li>
  <li><strong>Account lockout</strong> after repeated failures defeats a brute-force attack.</li>
</ul>

<h3>5. Preventing threats: technology and process</h3>
<ul>
  <li><strong>Encryption</strong> makes intercepted data unreadable; HTTPS, WPA3 and full-disk encryption are the common forms.</li>
  <li><strong>Regular updates</strong> close the vulnerabilities that are already public.</li>
  <li><strong>Backups</strong>, kept offline and tested, are the only defence against ransomware that works.</li>
  <li><strong>Input validation and parameterised queries</strong> stop SQL injection, because the input is treated as data rather than as code.</li>
  <li><strong>Salting and hashing passwords</strong> means a stolen database does not hand over the passwords.</li>
  <li><strong>Physical security</strong> — locked rooms, cable locks, no unattended screens — covers the threats that arrive on foot.</li>
</ul>
<p>These controls are layered on purpose. The principle is called defence in depth: a firewall that is correctly configured will still be passed by a convincing email, an email filter will still be passed by a phone call, and a password policy will still be passed by an insider. Each layer assumes the one before it has already failed, and the layers are chosen so that no single mistake loses the data. That is also why the answer to "which control is most important" is always "the one that is actually used" — an untested backup is not a backup, and a security policy nobody has read is not a control.</p>

<h3>6. Worked example: an incident report</h3>
<p>An employee receives an email that appears to come from the finance director, asking for an urgent payment to a new supplier. The payment is made. Identify the threat, explain how it could have been prevented, and state two controls that would have detected it.</p>
<p>The threat is phishing, and specifically spear phishing: the message is targeted, it uses a real name and a plausible reason, and it relies on urgency to stop the recipient checking. It is also business email compromise, because the aim is a fraudulent payment rather than credentials.</p>
<p>Prevention: user education so that a change of bank details is verified by a phone call to a known number, a second authorisation for payments above a threshold, and email authentication on the domain so a spoofed sender is rejected. The control that would have stopped this particular payment is the call-back procedure, because no amount of filtering catches every convincing message.</p>
<p>Detection: the finance system's audit log would show the payment and who authorised it, and the email gateway's log would show the original message and its sender. Reviewing both after the event is what turns an incident into a lesson, and a monitoring rule on new payees would have raised the alert before the money left.</p>

<h3>7. Legislation, policy and incident response</h3>
<p>Security is not only a technical matter: the law decides what counts as an offence and what an organisation owes the people whose data it holds, and a policy decides what staff are allowed to do. The <strong>Computer Misuse Act</strong> covers unauthorised access to a computer, unauthorised access with intent to commit a further offence, and unauthorised modification of data — which is why "I was only looking" is still an offence. Data protection law requires personal data to be processed lawfully, kept for no longer than necessary, kept accurate and held securely, and it gives the individual the right to see what is held about them and to have errors corrected.</p>
<ul>
  <li>Personal data is any information that can identify a living person, including a name combined with a date of birth or an address.</li>
  <li>An acceptable use policy states what staff and students may do on the network, and it is what makes a disciplinary response possible.</li>
  <li>A backup policy states how often data is copied, where the copy is kept and how a restore is tested.</li>
  <li>A password policy is only a control if it is enforced by the system rather than recommended in a document.</li>
  <li>A data breach must be reported to the regulator within a stated period where it is likely to affect individuals, so the response procedure is written before it is needed.</li>
</ul>
<p>When an incident does happen, the response follows the same five steps whatever the threat. <strong>Contain</strong> it — isolate the machine from the network rather than switching it off, because the memory holds evidence. <strong>Assess</strong> what was accessed and how. <strong>Report</strong> it to whoever the policy names, and to the regulator if personal data is involved. <strong>Recover</strong> from a known-good backup and change the credentials that may have been exposed. <strong>Review</strong> the logs and close the weakness that allowed it. The review is the step that is usually skipped and the only one that stops the same incident happening twice.</p>

<h3>8. Typical mistakes</h3>
<ul>
  <li>Listing threats without the matching control, when the question asks for both.</li>
  <li>Confusing a virus with a worm: a worm spreads by itself, a virus needs a host file and a user action.</li>
  <li>Describing a firewall as antivirus, or antivirus as a firewall.</li>
  <li>Saying encryption prevents data theft, when it prevents the data being read.</li>
  <li>Treating a password policy as sufficient against phishing, which does not need the password to be weak.</li>
  <li>Forgetting backups in a ransomware answer, which is the only control that restores the data.</li>
  <li>Calling a denial of service an attempt to steal data.</li>
</ul>

<h3>9. Exam-style questions</h3>
<ol>
  <li>Define the term phishing. (A fraudulent message that persuades the recipient to reveal information or open malicious software.)</li>
  <li>State two methods of preventing unauthorised access to a network. (Strong passwords with two-factor authentication; access levels.)</li>
  <li>Explain how a firewall helps to protect a network. (It filters traffic by rule and blocks connections that are not permitted.)</li>
  <li>Explain why regular backups are important against ransomware. (The encrypted files can be restored from a copy the attacker could not reach.)</li>
  <li>Describe how SQL injection works and one way to prevent it. (Input containing SQL is run as part of the query; parameterised queries treat it as data.)</li>
  <li>State one weakness of biometric authentication. (It cannot be changed if compromised.)</li>
</ol>

<h3>10. Revision checklist</h3>
<ul>
  <li>Name and describe the main cyber security threats.</li>
  <li>Explain social engineering and why user education is a control.</li>
  <li>Describe the methods used to detect an attack.</li>
  <li>Describe the methods used to prevent an attack, including authentication, encryption, updates and backups.</li>
  <li>Match each threat to the control that answers it.</li>
</ul>`,
};
