// OxfordAQA International GCSE Computer Science 9210 — topic 3.7 Relational
// databases and structured query language (SQL).
// Statements covered: 3.7.1 Relational databases, 3.7.2 Database design,
// 3.7.3 Structured Query Language (SQL).
//
// The SQL here is the board's own syntax and is written inside <pre> blocks so a
// student can copy it; no query depends on a feature of one database engine.
module.exports = {
  topicSlug: "relational-databases-and-structured-query-language-sql",
  title: "IGCSE Computer Science (OxfordAQA): Relational databases and SQL",
  html: `<h2>Relational databases and structured query language (SQL)</h2>
<p>A database is an organised store of data that can be searched, sorted and updated without rewriting the whole thing, and a relational database splits that data into tables that refer to each other by key. The three statements in 3.7 are design, structure and query: what the tables and keys are, how to lay them out so that nothing is stored twice, and how to ask a question of them in structured query language. The design half is where most marks are lost, because a table that repeats a customer's address on every order is easy to draw and impossible to keep correct — so the note starts with the keys and the normalisation rule that removes the repetition, and only then writes the queries.</p>

<h3>1. Tables, records and fields</h3>
<p>A relational database is a collection of tables, each holding one kind of thing. A table has fields (columns), each with a data type, and records (rows), each describing one instance.</p>
<ul>
  <li>A field is one attribute, such as a surname or a date of birth, and its type decides what may be stored.</li>
  <li>A record is one complete set of fields, such as one student.</li>
  <li>A table should hold one entity only: students in one table, courses in another.</li>
  <li>Data types keep the data honest: a date field rejects "next Tuesday", and a number field cannot be searched alphabetically by accident.</li>
  <li>A flat file holds everything in one table, which is exactly the design a relational database is meant to replace.</li>
</ul>

<h3>2. Primary and foreign keys</h3>
<p>A primary key uniquely identifies each record in its table. A foreign key is a field in one table that is the primary key of another, and it is what makes the relationship between the two.</p>
<ul>
  <li>A primary key must be unique and must never be null, which is why a student ID beats a name.</li>
  <li>A foreign key may repeat: many orders can belong to one customer, so the customer ID appears on every order.</li>
  <li>A one-to-many relationship is the common case, and it is drawn with the "one" side holding the primary key and the "many" side holding the foreign key.</li>
  <li>A many-to-many relationship needs a linking table whose primary key is the pair of foreign keys.</li>
  <li>Referential integrity means a foreign key must point at a record that exists, so an order cannot be saved for a customer who was deleted.</li>
</ul>

<h3>3. Database design and normalisation</h3>
<p>A good design stores each fact once. Normalisation is the process of removing repeated data, and the first three normal forms are enough for this specification.</p>
<ul>
  <li>First normal form: no repeating groups and no multi-valued fields — one phone number per field, not three in a list.</li>
  <li>Second normal form: every non-key field depends on the whole primary key, not on part of it.</li>
  <li>Third normal form: no non-key field depends on another non-key field — a postcode does not belong in a table keyed by student ID if it can be derived from the address.</li>
  <li>Repeating data causes update anomalies: change an address in one order and the others still hold the old one.</li>
  <li>It also causes insertion and deletion anomalies: a new customer cannot be added without an order, and deleting the last order deletes the customer.</li>
</ul>
<table border="1">
  <tr><th>Table</th><th>Primary key</th><th>Foreign key</th><th>Holds</th></tr>
  <tr><td>Student</td><td>StudentID</td><td>none</td><td>Name, date of birth, tutor group</td></tr>
  <tr><td>Course</td><td>CourseID</td><td>none</td><td>Title, level, teacher</td></tr>
  <tr><td>Enrolment</td><td>StudentID + CourseID</td><td>StudentID, CourseID</td><td>The link between the two</td></tr>
</table>

<h3>4. Structured Query Language</h3>
<p>SQL is the language used to create, read, update and delete data in a relational database. A query names the fields it wants, the table they are in, and the condition that decides which records qualify.</p>
<pre>SELECT Surname, Forename
FROM Student
WHERE YearGroup = 10
ORDER BY Surname ASC;</pre>
<p>SELECT lists the fields, FROM names the table, WHERE filters the records and ORDER BY sorts the result. Each clause is optional except SELECT and FROM, and the semicolon ends the statement.</p>
<ul>
  <li>SELECT * returns every field, which is convenient in a console and wasteful in a program.</li>
  <li>WHERE uses =, &lt;&gt;, &lt;, &gt;, &lt;= and &gt;=, and AND, OR and NOT combine conditions.</li>
  <li>LIKE with a wildcard matches part of a value: WHERE Surname LIKE "Sm%" finds every name beginning Sm.</li>
  <li>BETWEEN tests a range, and IN tests a list: WHERE YearGroup IN (9, 10, 11).</li>
  <li>ORDER BY sorts ascending by default; DESC reverses it.</li>
  <li>COUNT, SUM, AVG, MIN and MAX summarise: SELECT COUNT(*) FROM Student WHERE YearGroup = 10.</li>
  <li>GROUP BY collects rows with the same value so an aggregate can be taken over each group.</li>
</ul>

<h3>5. Joining tables</h3>
<p>A join answers a question that spans two tables, which is the whole point of storing them separately. The join condition matches the foreign key to the primary key.</p>
<pre>SELECT Student.Surname, Course.Title
FROM Student
INNER JOIN Enrolment ON Student.StudentID = Enrolment.StudentID
INNER JOIN Course ON Enrolment.CourseID = Course.CourseID
WHERE Course.Level = 'A2';</pre>
<p>An inner join returns only the records that match on both sides. A left join keeps every record from the first table even where there is no match, which is how a query finds students with no enrolments at all.</p>

<h3>6. Changing data</h3>
<ul>
  <li>INSERT INTO Student (StudentID, Surname, YearGroup) VALUES (1042, 'Ali', 10);</li>
  <li>UPDATE Student SET YearGroup = 11 WHERE StudentID = 1042;</li>
  <li>DELETE FROM Student WHERE StudentID = 1042;</li>
  <li>An UPDATE or DELETE without a WHERE clause changes every record, which is the classic destructive mistake.</li>
  <li>A transaction groups statements so that either all of them happen or none does, which is how a half-finished transfer is avoided.</li>
</ul>
<p>Constraints are the rules the database itself enforces, and they are worth more than a validation routine because they cannot be bypassed by a different program. NOT NULL refuses a missing value, UNIQUE refuses a duplicate, CHECK refuses a value outside a stated condition, and a DEFAULT supplies one when none is given. Together with the primary and foreign keys they mean that a badly written application cannot quietly store nonsense: the insert fails and says why.</p>
<p>An index is a separate structure that lets the database find records without reading every row, rather like the index at the back of a book. It speeds up a search on the indexed field and slows down every insert, because the index must be updated too, which is why an index is added to the fields that are searched and not to all of them. A view is a saved query presented as if it were a table; it lets a report see one column of a customer record without granting access to the rest, and it is the usual answer to "how would you let a user see this and nothing else".</p>

<h3>7. Worked example</h3>
<p>A library database has Book(BookID, Title, AuthorID) and Loan(LoanID, BookID, MemberID, DateOut, DateReturned). Write a query for the titles currently on loan, and explain why the design keeps the author in a separate table.</p>
<p>The query joins Book to Loan on BookID and filters on the returned date being empty, because a book that has come back is no longer on loan:</p>
<pre>SELECT Book.Title
FROM Book
INNER JOIN Loan ON Book.BookID = Loan.BookID
WHERE Loan.DateReturned IS NULL;</pre>
<p>The author belongs in an Author table keyed by AuthorID, with AuthorID as a foreign key in Book, because one author writes many books. Keeping the name in Book would repeat it on every title, so a correction to a spelling would have to be made once per book and would eventually be made inconsistently — the update anomaly. The separate table also lets an author exist before their first book is catalogued.</p>
<p>Now a second query: the number of loans per member, in descending order. SELECT MemberID, COUNT(*) FROM Loan GROUP BY MemberID ORDER BY COUNT(*) DESC; The GROUP BY collapses each member's loans into one row, and the COUNT counts within each group rather than across the whole table.</p>

<h3>8. From design to a working database</h3>
<p>A design is finished when someone else could build the database from it without asking a question. That means an entity-relationship diagram showing each entity and the relationship between them, with the cardinality marked: one-to-many is the common case, many-to-many needs a linking table, and one-to-one is rare enough that it usually means two entities should be merged. The diagram is not decoration — the foreign keys in the tables are read directly off it, which is why a missing relationship on the diagram shows up as a join that cannot be written.</p>
<ul>
  <li>A data dictionary lists each field with its type, its length, whether it may be null and what it means, which is what stops two people building the same field differently.</li>
  <li>Test data should include a normal record, a boundary value and a deliberately invalid one, because the last two are where a constraint earns its place.</li>
  <li>Write the query for the report before building the tables: a question that cannot be answered by a join is a design that is missing a relationship.</li>
  <li>Check the delete path. Removing a customer who has orders either fails on the foreign key or cascades and destroys history, and the choice must be deliberate.</li>
  <li>Keep a record of who may read which table, because a database that is correct and readable by everyone is still a data breach.</li>
</ul>
<p>The normalisation walk is worth doing once in full. Take an order table holding OrderID, CustomerName, CustomerAddress, ProductName and Price. CustomerName and CustomerAddress repeat on every order for that customer, so they depend on the customer rather than on the order: move them to a Customer table keyed by CustomerID. ProductName and Price repeat on every order for that product, so they belong in a Product table keyed by ProductID. What remains is the Order line, keyed by OrderID and ProductID together, holding the quantity. Each fact is now stored once, an address change is a single update, and a product can exist before anyone orders it.</p>

<h3>9. Typical mistakes</h3>
<ul>
  <li>Omitting the WHERE clause on an UPDATE or DELETE.</li>
  <li>Joining on the wrong pair of fields, so the result multiplies records.</li>
  <li>Using a name as a primary key, then finding two students with the same name.</li>
  <li>Storing a list of values in one field, which is not first normal form.</li>
  <li>Writing SELECT with a field that is not in the FROM table or not aggregated in a GROUP BY.</li>
  <li>Confusing a primary key with a foreign key when asked to identify one.</li>
  <li>Assuming a join is a copy of the data rather than a view of it.</li>
</ul>

<h3>10. Exam-style questions</h3>
<ol>
  <li>Define a primary key. (A field that uniquely identifies each record in a table.)</li>
  <li>Explain why a foreign key is used. (It links a record to a record in another table and enforces referential integrity.)</li>
  <li>Write a query to list the titles of all books by one author. (SELECT Title FROM Book WHERE AuthorID = 12;)</li>
  <li>State one problem caused by storing the same data in more than one table. (Update anomaly: one copy is changed and the others are not.)</li>
  <li>Write a query to count the loans made in a term. (SELECT COUNT(*) FROM Loan WHERE DateOut BETWEEN '2026-09-01' AND '2026-12-20';)</li>
</ol>

<h3>11. Revision checklist</h3>
<ul>
  <li>Identify tables, records, fields and data types.</li>
  <li>Identify and explain primary and foreign keys, and the relationships they create.</li>
  <li>Explain normalisation and the anomalies it prevents.</li>
  <li>Write SELECT queries with WHERE, ORDER BY, LIKE, IN, BETWEEN and aggregates.</li>
  <li>Join two tables on a matching key.</li>
  <li>Write INSERT, UPDATE and DELETE statements safely.</li>
</ul>`,
};
