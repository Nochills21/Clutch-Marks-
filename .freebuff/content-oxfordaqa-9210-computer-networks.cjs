// OxfordAQA International GCSE Computer Science 9210 — topic 3.5 Computer networks.
// The board prints 3.5 as a single flat Content table with no numbered
// subsections, so this topic carries no syllabus statements of its own. The note
// is written from that table's own wording: LAN and WAN, wired and wireless,
// topologies, protocols and network security.
module.exports = {
  topicSlug: "computer-networks",
  title: "IGCSE Computer Science (OxfordAQA): Computer networks",
  html: `<h2>Computer networks</h2>
<p>A network is two or more devices connected so that they can share data and resources, and almost every question in this part of 9210 comes back to a trade: a network shares a printer and a file, and it also gives an attacker one way in. The board prints this section as a single table rather than as numbered subsections, so there are no statement codes to learn — but the content is the list in that table, and the exam uses its wording: define a network, describe LAN and WAN, discuss the benefits and risks, explain topologies, name the protocols and explain network security. This note follows that order and keeps every protocol attached to what it is for, because a list of nine protocols is worth nothing without the sentence that says why each exists.</p>

<h3>1. What a network is, and why build one</h3>
<p>A network connects devices so that they can communicate and share resources. It can be as small as two computers and a printer in a room, or as large as the internet.</p>
<ul>
  <li><strong>Benefits</strong>: shared hardware such as printers and storage, shared software and data, central backup, communication between users, and remote access.</li>
  <li><strong>Risks</strong>: a single point of failure, malware spreading from one machine to all, unauthorised access, and the cost and skill needed to administer it.</li>
  <li>A network needs hardware to connect it — a network interface card, cabling or a wireless access point, and often a switch or router.</li>
  <li>Central storage makes backup and version control possible, which is the practical answer to "one benefit of a network" in a business context.</li>
  <li>The bigger the network, the more the risks matter: one infected laptop on a school network can reach the file server.</li>
</ul>

<h3>2. LAN and WAN</h3>
<p>A local area network covers a small geographical area and is usually owned and controlled by one organisation; a wide area network covers a large geographical area and is usually under collective or distributed ownership.</p>
<table border="1">
  <tr><th>Feature</th><th>LAN</th><th>WAN</th></tr>
  <tr><td>Area covered</td><td>A room, a building, a campus</td><td>A city, a country, the world</td></tr>
  <tr><td>Ownership</td><td>One person or organisation</td><td>Collective or distributed</td></tr>
  <tr><td>Example</td><td>A school network</td><td>The internet</td></tr>
  <tr><td>Typical connection</td><td>Ethernet cable or Wi-Fi</td><td>Leased line, fibre, satellite</td></tr>
</table>
<p>The internet is the largest WAN and is not owned by anyone; the World Wide Web is a service that runs on it, which is a distinction the exam likes to test.</p>

<h3>3. Wired and wireless</h3>
<p>A wired network uses cables; a wireless network uses radio waves through an access point. Each has a place, and the answer to "which is better" always depends on the context.</p>
<ul>
  <li>Copper cable is cheap and carries electrical signals; fibre optic cable carries light, is faster over long distances and is immune to electrical interference.</li>
  <li>Wired connections are faster, more stable and harder to intercept without physical access.</li>
  <li>Wireless connections allow movement and avoid the cost of cabling, which is why phones and laptops use them.</li>
  <li>Wireless signals weaken with distance and can be blocked by walls, and they can be intercepted by anyone in range.</li>
  <li>A wireless network needs a WAP, a network interface card that supports wireless, and encryption such as WPA2 or WPA3.</li>
</ul>

<h3>4. Topologies</h3>
<p>A topology is the arrangement of the connections. The specification names star and bus, and a star is what almost every modern LAN uses.</p>
<ul>
  <li>In a <strong>star</strong> topology every device connects to a central switch or hub; a failure of one cable affects one device, but a failure of the central device stops the network.</li>
  <li>In a <strong>bus</strong> topology all devices share one backbone cable; a break in the backbone stops the network, and performance falls as traffic grows.</li>
  <li>A star is easy to add to and easy to diagnose, because each device has its own link.</li>
  <li>A bus needs less cable, which is its only real advantage.</li>
  <li>The exam asks for the shape, the effect of a failure and the cost of cabling, so be ready to compare on those three.</li>
</ul>

<h3>5. Protocols</h3>
<p>A protocol is a set of rules that govern how data is transmitted and received by devices. Each protocol exists to solve one problem, and knowing the problem is what makes the name worth remembering.</p>
<ul>
  <li><strong>Ethernet</strong> is a family of protocols for wired local networks, not a single protocol.</li>
  <li><strong>Wi-Fi</strong> is a family of protocols for wireless local networks; the generic term for such a network is WLAN, and Wi-Fi is a trademark.</li>
  <li><strong>TCP</strong> breaks data into packets, reassembles them and requests retransmission of lost ones.</li>
  <li><strong>IP</strong> addresses and routes packets between networks.</li>
  <li><strong>UDP</strong> sends packets without confirming delivery, which suits streaming and games where speed matters more than a lost frame.</li>
  <li><strong>HTTP</strong> transfers web pages and <strong>HTTPS</strong> is HTTP encrypted with TLS.</li>
  <li><strong>FTP</strong> transfers files, and the email protocols are <strong>SMTP</strong> for sending, <strong>IMAP</strong> for reading mail on the server and <strong>POP3</strong> for downloading it.</li>
</ul>
<p>The reason there are nine protocols rather than one is that they operate at different levels and solve different problems. A message is split into packets, each packet is addressed so that it can be routed independently, and the packets may take different paths and arrive out of order — which is exactly why a protocol is needed to reassemble them and to ask for the missing ones again. A lost packet in a file download must be retransmitted; a lost frame in a video call is better skipped, which is the distinction between TCP and UDP in one sentence.</p>

<h3>6. Network security</h3>
<p>Security on a network is layered: authenticate the user, encrypt the traffic, and limit what each user can reach.</p>
<ul>
  <li><strong>User authentication</strong>: a username and password, ideally with two-factor authentication.</li>
  <li><strong>Encryption</strong>: WPA2 or WPA3 on wireless, and HTTPS or a VPN on the wider network.</li>
  <li><strong>Firewall</strong>: filters incoming and outgoing traffic by rule.</li>
  <li><strong>MAC address filtering</strong>: allows only listed devices, which stops casual access but is easy to spoof.</li>
  <li><strong>Access levels</strong>: each user sees only the files their role needs.</li>
  <li><strong>SSID hiding</strong>: stops the network appearing in a list, which is not a security control on its own.</li>
  <li><strong>Physical security</strong>: lock the server room and the switch cabinets, because a network is only as secure as its ports.</li>
</ul>

<h3>7. Worked example</h3>
<p>A school wants to connect three buildings. Each building has 40 computers and a printer, and students use laptops that move between rooms. Recommend a topology and a mix of connections, and justify each choice with one benefit and one risk.</p>
<p>Use a star topology in each building, with a switch in a cabinet, and connect the three switches to a central router. A star is chosen because a faulty cable takes out one computer rather than the building, and the risk is that the central switch is a single point of failure — so the cabinet is locked and the switch is on a UPS.</p>
<p>Use wired Ethernet for the 40 fixed computers and the printers, because it is faster and more stable and harder to intercept. Use wireless access points for the student laptops, because they move and cabling every room is wasteful; the risk is that the signal reaches outside the building, so the network uses WPA3 and the access points are turned down to cover only the rooms.</p>
<p>Now the protocol side. A student opens a web page: HTTPS carries the request and the response, TCP splits it into packets and reassembles them, IP routes each packet across the school network and the internet, and Ethernet or Wi-Fi carries the packets over the local link. Naming which protocol does which, in that order, is what a six-mark question on "how the page is delivered" is looking for.</p>

<h3>8. Packets, addressing and the internet</h3>
<p>Data does not travel across a network in one piece. It is split into <strong>packets</strong>, each carrying a header with the sender and destination addresses, a sequence number and a check value, and each packet is routed independently. That is why a large file can arrive with its packets out of order and still be reassembled correctly, and why one lost packet costs a retransmission rather than the whole file.</p>
<ul>
  <li>Packet switching shares the network: many messages use the same links at once, interleaved, rather than reserving a line for one conversation.</li>
  <li>An <strong>IP address</strong> identifies a device's location on a network and can change when it joins a different network.</li>
  <li>A <strong>MAC address</strong> is fixed in the network interface and identifies the hardware on the local link, which is why filtering by MAC is only a local control.</li>
  <li><strong>DNS</strong> translates a domain name into an IP address, so a browser can reach a server whose address nobody memorised.</li>
  <li><strong>DHCP</strong> hands a device its IP address, subnet mask and gateway automatically when it joins.</li>
  <li>A <strong>router</strong> forwards packets between networks and chooses the next hop; a <strong>switch</strong> forwards frames between devices on the same network.</li>
  <li>An <strong>ISP</strong> provides the connection from a LAN to the wider internet, which is the boundary where a home network becomes a WAN.</li>
</ul>
<p>Tracing one request shows how the pieces fit. A student types a domain name; the device asks DNS for the address; DHCP has already given it an address and a gateway; the request is split into packets and sent to the router; the router forwards each packet towards the ISP; the packets cross several networks, arriving by different routes; the server reassembles them, and the response follows the same path back. Naming that sequence, with the protocol responsible for each step, is what a long "describe how the page is delivered" question is actually asking for.</p>

<h3>9. Typical mistakes</h3>
<ul>
  <li>Saying the internet and the World Wide Web are the same thing.</li>
  <li>Describing a WAN as "a big LAN" without mentioning ownership or geographical area.</li>
  <li>Listing protocols without saying what each is for.</li>
  <li>Claiming a wireless network is more secure because there are no cables to tap.</li>
  <li>Confusing a switch (within a network) with a router (between networks).</li>
  <li>Giving only benefits or only risks when the question says "discuss".</li>
  <li>Saying MAC filtering secures a network, when a MAC address is easy to clone.</li>
</ul>

<h3>10. Exam-style questions</h3>
<ol>
  <li>Define a computer network. (Two or more devices connected to share data and resources.)</li>
  <li>State two differences between a LAN and a WAN. (Area covered and ownership.)</li>
  <li>Describe one benefit and one risk of a school network. (Shared printers and files; malware can spread to every machine.)</li>
  <li>Explain why fibre optic cable is used between buildings. (It carries data faster over distance and is not affected by electrical interference.)</li>
  <li>State the purpose of TCP and of IP. (TCP splits and reassembles packets and retransmits lost ones; IP addresses and routes packets.)</li>
  <li>Explain one method of securing a wireless network. (WPA3 encryption means intercepted traffic cannot be read without the key.)</li>
</ol>

<h3>11. Revision checklist</h3>
<ul>
  <li>Define a network and give benefits and risks.</li>
  <li>Compare LAN and WAN by area, ownership and example.</li>
  <li>Compare wired and wireless connections, including cable types.</li>
  <li>Describe star and bus topologies, including the effect of a failure.</li>
  <li>Name the common protocols and state what each is for.</li>
  <li>Explain the methods used to secure a network.</li>
</ul>`,
};
