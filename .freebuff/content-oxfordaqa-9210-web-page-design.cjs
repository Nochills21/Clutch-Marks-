// OxfordAQA International GCSE Computer Science 9210 — topic 3.8 Web page design.
// Statements covered: 3.8.1 Key concepts, 3.8.2 Hypertext Markup Language (HTML).
//
// The HTML is written inside <pre> blocks and kept to the elements the
// specification names, so a student can type it into a file and open it.
module.exports = {
  topicSlug: "web-page-design",
  title: "IGCSE Computer Science (OxfordAQA): Web page design",
  html: `<h2>Web page design</h2>
<p>A web page is a text file of markup that a browser interprets, and designing one is two jobs that the exam keeps separate: the concepts that decide what belongs on the page and how it is laid out, and the hypertext markup language that actually writes it. The two statements in 3.8 ask for both. The concepts half is about purpose, audience, navigation, consistency and accessibility — the questions a designer answers before opening an editor — and the HTML half is the elements, attributes and structure that turn those decisions into a file. Everything here is plain HTML with no styling framework, because the specification asks for the markup a browser reads, not for a tool that generates it.</p>

<h3>1. Key concepts: purpose and audience</h3>
<p>A page is designed for a purpose and an audience, and both decide everything else. A page for parents checking term dates and a page for students revising are not the same page, even if they share a colour scheme.</p>
<ul>
  <li>State the purpose in one sentence: inform, persuade, sell, instruct or entertain.</li>
  <li>Identify the audience's age, device and knowledge, because all three change the design.</li>
  <li>Choose the content that serves the purpose and remove the rest; a page that says everything says nothing.</li>
  <li>Write for scanning: short paragraphs, informative headings and lists.</li>
  <li>Check the reading level: jargon excludes an audience faster than a bad colour scheme.</li>
</ul>

<h3>2. Layout, navigation and consistency</h3>
<p>A page is read in a pattern, and a layout either helps that or fights it. Consistency across pages is what makes a site feel like a site rather than a folder of documents.</p>
<ul>
  <li>A grid gives every page the same header, navigation, content area and footer.</li>
  <li>Navigation must be in the same place on every page and must show the reader where they are.</li>
  <li>Contrast and alignment do the work that borders used to: a heading is a heading because it is bigger and bolder, not because it is boxed.</li>
  <li>White space is a design element; a crowded page is harder to read than a sparse one.</li>
  <li>Images support the text and must be relevant, sized correctly and given alternative text.</li>
  <li>A house style fixes fonts, colours and heading sizes so that a new page can be added without redesigning the site.</li>
</ul>
<p>A page is also read on a phone, and the majority of a school's visitors will arrive on one. A responsive design lets the layout reflow to the width available, so the same markup serves a large monitor and a small screen without a separate mobile site. The practical rules are to size images in relative terms, to avoid fixed widths, and to test at a narrow width before calling the design finished — a page that needs horizontal scrolling on a phone has failed the first test an audience applies. Test on the smallest screen the audience actually uses, at the font size a reader would choose, because that is the combination in which a layout breaks.</p>

<h3>3. Accessibility and the law</h3>
<p>An accessible page can be used by someone with a visual, hearing, motor or cognitive impairment, and accessibility is also a legal requirement for many public sites.</p>
<ul>
  <li>Alternative text on every meaningful image, so a screen reader can describe it.</li>
  <li>Sufficient contrast between text and background, and text that can be resized without breaking the layout.</li>
  <li>Semantic headings in order — one h1, then h2 — so a screen reader can navigate by structure.</li>
  <li>Labels tied to form inputs, because a placeholder disappears as soon as typing starts.</li>
  <li>No meaning carried by colour alone, since a reader who cannot distinguish red from green loses the meaning.</li>
  <li>Keyboard navigation for everything a mouse can do.</li>
</ul>

<h3>4. Hypertext Markup Language: structure</h3>
<p>HTML describes structure with elements, and an element is an opening tag, its content and a closing tag. Tags are nested rather than overlapped, and the outermost element is the document itself.</p>
<pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;head&gt;
    &lt;title&gt;Revision timetable&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;h1&gt;Revision timetable&lt;/h1&gt;
    &lt;p&gt;Print this page and pin it above your desk.&lt;/p&gt;
  &lt;/body&gt;
&lt;/html&gt;</pre>
<ul>
  <li>The head holds information about the page and the body holds what is displayed.</li>
  <li>The title appears in the browser tab and in search results; it is not a heading on the page.</li>
  <li>Headings run from h1 to h6, and they describe importance rather than size.</li>
  <li>A paragraph is p, a line break is br, and a horizontal rule is hr.</li>
  <li>An ordered list is ol with li items; an unordered list is ul with li items.</li>
  <li>Strong and em mark importance and emphasis; the browser renders both differently from plain text.</li>
</ul>

<h3>5. Links, images and attributes</h3>
<p>An attribute is a name and a value inside the opening tag, and it configures the element. The anchor and image elements depend on theirs.</p>
<pre>&lt;a href="https://example.org/notes"&gt;Open the notes&lt;/a&gt;
&lt;img src="diagram.png" alt="A labelled diagram of the water cycle" width="400"&gt;</pre>
<ul>
  <li>href gives the destination of a link, and the link text should say where it goes — "click here" tells a screen-reader user nothing.</li>
  <li>src gives the path of an image, and alt gives its description for a reader who cannot see it.</li>
  <li>An image that is purely decorative takes an empty alt so that a reader skips it.</li>
  <li>Attributes are quoted, and an unquoted value with a space in it breaks the tag.</li>
  <li>A relative path finds a file in the same site; an absolute URL includes the protocol and host.</li>
</ul>

<h3>6. Tables and forms</h3>
<ul>
  <li>A table is table, with tr for a row, th for a heading cell and td for a data cell.</li>
  <li>A table is for data, not for layout: using one to position content breaks accessibility and resizing.</li>
  <li>A form is form, with input, label, select and button inside it.</li>
  <li>The input type decides the control and the validation: text, email, number, password, checkbox, radio.</li>
  <li>A label with a for attribute tied to the input's id is what makes the form usable with a screen reader.</li>
  <li>A submit button sends the form's data to the address in the form's action attribute.</li>
</ul>

<h3>7. Worked example</h3>
<p>Write the markup for a page whose purpose is to give Year 10 students the three revision topics for a test, with a link to each topic's notes. Then state two accessibility decisions you made and why.</p>
<pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;head&gt;
    &lt;title&gt;Year 10 test: three topics&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;h1&gt;Year 10 test: three topics&lt;/h1&gt;
    &lt;p&gt;The test covers the three topics below. Read the notes before Friday.&lt;/p&gt;
    &lt;ul&gt;
      &lt;li&gt;&lt;a href="number.html"&gt;Number: fractions and percentages&lt;/a&gt;&lt;/li&gt;
      &lt;li&gt;&lt;a href="algebra.html"&gt;Algebra: solving equations&lt;/a&gt;&lt;/li&gt;
      &lt;li&gt;&lt;a href="geometry.html"&gt;Geometry: angles and area&lt;/a&gt;&lt;/li&gt;
    &lt;/ul&gt;
  &lt;/body&gt;
&lt;/html&gt;</pre>
<p>The first accessibility decision is the single h1 followed by plain paragraphs and a list, so the page has a structure a screen reader can navigate by heading rather than by reading every line. The second is the link text: each link names its topic, so a reader who hears only the links still knows where each one goes.</p>
<p>A third decision, if the page carried a diagram, would be alternative text that describes what the diagram shows rather than the file name — alt="Diagram of a triangle with the angle marked" rather than alt="triangle.png". The purpose and the audience decide the content; the markup decides whether the audience can reach it.</p>

<h3>8. Testing, validating and publishing a page</h3>
<p>A page is not finished when it looks right on the machine it was written on. Testing answers three separate questions — is the markup valid, does it work in the browsers the audience uses, and can everyone reach the content — and each has its own method. A <strong>validator</strong> checks the markup against the HTML standard and reports unclosed tags and illegal nesting, which browsers silently repair in ways that differ from one another. Cross-browser testing opens the page in the browsers and widths the audience actually uses, because a layout that works at 1440 pixels may break at 360.</p>
<ul>
  <li>Check every link, including the ones that point at a file that has been renamed — a broken link is the most common defect on a school site.</li>
  <li>Test the page with images blocked, to see whether the alternative text carries the meaning.</li>
  <li>Navigate with the keyboard only, which is how a reader who cannot use a mouse experiences the page.</li>
  <li>Read the page with a screen reader once, which finds a missing label faster than any checklist.</li>
  <li>Validate the HTML before publishing, then again after any edit: a single unclosed element can restructure everything below it.</li>
</ul>
<p>Publishing means putting the files on a web server, and the file structure is part of the design. A relative path such as notes.html resolves against the page that contains the link, so moving a page into a folder breaks every relative link inside it unless the paths move too. An absolute URL keeps working from anywhere but pins the page to one host, which is why a site's own pages use relative paths and only external links are absolute. The home page must be named as the server expects — usually index.html — or the site answers with a directory listing instead of the page.</p>

<h3>9. Typical mistakes</h3>
<ul>
  <li>Using headings for size rather than importance, so a page has three h1 elements and no structure.</li>
  <li>Forgetting a closing tag, which the browser may silently repair in a way the exam does not expect.</li>
  <li>Putting the page's title in an h1 and leaving the title element empty.</li>
  <li>Using an image for text, which cannot be resized, translated or read aloud.</li>
  <li>Writing alt text as the file name, or omitting it on a meaningful image.</li>
  <li>Laying out a page with a table, which breaks on a small screen.</li>
  <li>Relying on colour alone to show which navigation item is current.</li>
</ul>

<h3>10. Exam-style questions</h3>
<ol>
  <li>State two key concepts a designer considers before building a page. (Purpose and audience.)</li>
  <li>Explain why a title element is needed. (It names the page in the tab and in search results.)</li>
  <li>Write the HTML for a link to a page called notes.html with the text "Read the notes". (An anchor with href="notes.html".)</li>
  <li>State two reasons for adding alternative text to an image. (A screen reader can describe it, and it is displayed if the image fails to load.)</li>
  <li>Explain why a table should not be used for page layout. (It is not semantic, it breaks on small screens and it confuses a screen reader.)</li>
</ol>

<h3>11. Revision checklist</h3>
<ul>
  <li>Describe purpose, audience, content selection and reading level.</li>
  <li>Explain layout, navigation and consistency across pages.</li>
  <li>Describe accessibility requirements and why they matter.</li>
  <li>Write the structure of an HTML document, including head, title and body.</li>
  <li>Use headings, paragraphs, lists and emphasis correctly.</li>
  <li>Write links, images, tables and forms with the attributes they need.</li>
</ul>`,
};
