/**
 * Edexcel International A Level Computer Science (YCP01) — A2 notes.
 * Units: WCP03 (Advanced Principles of Computer Science),
 * WCP04 (Advanced Practical Programming and Problem-solving).
 */
module.exports = [
  {
    topicSlug: "advanced-principles",
    title: "A2 Computer Science (Edexcel): Advanced Principles",
    html: `
<h2>A2 Level Computer Science (Edexcel): Advanced Principles of Computer Science</h2>
<p>Edexcel International A Level Computer Science (YCP01) Advanced Principles of Computer Science, unit WCP03, is worth 80 marks and 25% of the International A Level. It extends the AS principles into programming paradigms, abstract data types, graph algorithms, complexity, assembly language, Boolean logic and data modelling. The paper rewards precise technical language and the ability to compare approaches rather than recite one. This note explains each concept, traces the standard algorithms, and ends with exam-style practice.</p>

<h3>What WCP03 asks of you</h3>
<p>The specification expects you to choose a data structure or paradigm for a scenario, explain the trade-offs, and read or write algorithms at a higher level of abstraction than in WCP02. You should be able to interpret assembly code, simplify a Boolean expression, normalise a relation, and judge whether a problem is tractable. The longer answers often ask for a comparison, so name both sides of the trade-off and reach a judgement.</p>
<ul>
<li>Compare procedural, object-oriented, functional and declarative paradigms.</li>
<li>Describe abstract data types and their operations, including stacks, queues, trees, graphs and hash tables.</li>
<li>Trace breadth-first, depth-first and Dijkstra algorithms on a graph.</li>
<li>Compare adjacency matrices and adjacency lists, and analyse time and space complexity.</li>
<li>Read and write simple assembly-language programs, and explain addressing modes.</li>
<li>Simplify Boolean expressions using algebra, De Morgan's laws and Karnaugh maps.</li>
<li>Normalise relations to third normal form and explain keys and referential integrity.</li>
<li>Evaluate the tractability of a problem and the limits of computation.</li>
</ul>

<h3>Programming paradigms</h3>
<p>A paradigm is a style of organising a program. Procedural programming decomposes a problem into procedures and functions that operate on shared data; it is direct and efficient, but as a program grows the data and the code that changes it can become entangled. Object-oriented programming groups data and behaviour into objects, with classes as templates; it supports encapsulation, inheritance and polymorphism, which makes large systems easier to extend, at the cost of more structure and indirection.</p>
<p>Functional programming treats computation as the evaluation of pure functions. A pure function's output depends only on its arguments and it has no side effects, which makes it easier to test and reason about. Immutable data and higher-order functions, which take or return other functions, are characteristic. Recursion replaces loops in many functional programs. The paradigm suits parallel and data-processing work, but it can be less intuitive for stateful interaction and may use more memory.</p>
<p>Declarative programming describes what the result should be rather than how to compute it. SQL is declarative: the query states the rows and columns wanted, and the database engine chooses a plan. Logic programming, such as Prolog, states facts and rules and asks the system to derive a conclusion. Declarative code can be concise and optimisable, but the programmer has less control over performance and must understand the engine's semantics.</p>
<p>Most real systems mix paradigms. A web application may use an object-oriented server, functional data transformations and SQL queries. The choice should follow the problem: use objects for entities with state and behaviour, functions for stateless transformations, and declarative queries for data retrieval. A comparison answer should name the problem's needs before recommending a paradigm.</p>
<p>Languages are translated by compilers or interpreters. A compiler translates the whole source program into machine code before execution, reports all syntax errors together, and produces a fast executable that is platform-specific. An interpreter translates and executes one statement at a time, stops at the first error, and is more portable but slower. Many languages use a hybrid: source is compiled to bytecode, which a virtual machine interprets, often with just-in-time compilation of hot paths.</p>

<h3>Abstract data types</h3>
<p>An abstract data type is defined by its operations and their behaviour, not by its implementation. A stack supports push, pop, peek and isEmpty, with last-in-first-out behaviour. A queue supports enqueue, dequeue, peek and isEmpty, with first-in-first-out behaviour. A priority queue returns the highest-priority element first, regardless of arrival order. The abstraction lets the programmer choose an implementation, such as an array or a linked list, without changing the code that uses the operations.</p>
<p>A linked list stores nodes with a value and a reference to the next node. It supports efficient insertion and deletion at a known position, but access to the nth element is O(n). A doubly linked list also stores a previous reference, which allows traversal in both directions at the cost of extra memory. A circular linked list connects the last node back to the first, which suits round-robin scheduling.</p>
<p>A tree is a hierarchical structure with a root and child nodes. A binary tree has at most two children per node. A binary search tree keeps smaller keys to the left and larger keys to the right, so search, insertion and deletion are O(log n) when the tree is balanced and O(n) when it degenerates into a chain. A heap is a complete binary tree that maintains the heap property, which makes it suitable for a priority queue.</p>
<p>A graph consists of vertices and edges. Edges may be directed or undirected, weighted or unweighted. A graph can be represented by an adjacency matrix, which uses O(V&sup2;) space and gives O(1) edge lookup, or by an adjacency list, which uses O(V + E) space and is more efficient for sparse graphs. The choice depends on density and on the operations the algorithm performs.</p>
<p>A hash table maps keys to values using a hash function. A good hash distributes keys uniformly and is quick to compute. Collisions are handled by chaining, where each bucket holds a list, or by open addressing, where the algorithm probes for the next free slot. The average complexity is O(1) for lookup, insertion and deletion, but the worst case is O(n) if many keys collide. The load factor, the number of entries divided by the number of buckets, determines when to resize.</p>

<h3>Graph algorithms</h3>
<p>Breadth-first search explores a graph level by level from a start vertex, using a queue. It finds the shortest path in an unweighted graph, measured by the number of edges, and it visits each vertex and edge once, so it is O(V + E). It also finds connected components and can test whether a graph is bipartite. The queue ensures that all vertices at distance d are visited before any at distance d + 1.</p>
<p>Depth-first search explores as far as possible along each branch before backtracking, using a stack or recursion. It is O(V + E) and is used for cycle detection, topological sorting and finding connected components. A recursive implementation can overflow the call stack on a deep graph, so an explicit stack may be preferable. The order of visited vertices depends on the order in which neighbours are examined.</p>
<p>Dijkstra's algorithm finds the shortest path from a source to every other vertex in a graph with non-negative edge weights. It keeps a set of unvisited vertices with tentative distances, repeatedly selects the unvisited vertex with the smallest distance, and relaxes its neighbours. With a binary heap priority queue, the complexity is O((V + E) log V). The algorithm fails with negative weights, because a later edge could reduce a distance already finalised; Bellman-Ford handles negative weights in O(VE).</p>
<p>A* search is a variant of Dijkstra that uses a heuristic estimate of the remaining distance. It selects the vertex with the smallest f = g + h, where g is the cost so far and h is the heuristic. If the heuristic never overestimates the true cost (it is admissible), A* is optimal. A good heuristic reduces the number of vertices explored, which is why A* is used in route planning and games.</p>
<p>For a graph with vertices A, B, C and D, edges A&ndash;B weight 4, A&ndash;C weight 2, C&ndash;B weight 1, B&ndash;D weight 5 and C&ndash;D weight 8, Dijkstra from A gives: A = 0; C = 2; B = 3 through C, which is better than 4 through A; D = 8 through B, better than 10 through C. The shortest path to D is A &rarr; C &rarr; B &rarr; D with cost 8. The trace should show the tentative distances after each selection, not just the final answer.</p>

<h3>Complexity and tractability</h3>
<p>Time complexity describes how the number of operations grows with the input size, ignoring constants and lower-order terms. Constant O(1), logarithmic O(log n), linear O(n), linearithmic O(n log n), quadratic O(n&sup2;), cubic O(n&sup3;) and exponential O(2<sup>n</sup>) are the standard classes. An O(n log n) sort is preferable to an O(n&sup2;) sort for large inputs, even if the latter is faster for very small lists because of its lower overhead.</p>
<p>Space complexity describes memory use in the same way. An algorithm that copies the whole input uses O(n) extra space; an in-place algorithm uses O(1) extra space. Merge sort is O(n) space because it needs a temporary array, while quicksort can be O(log n) space for the recursion stack. The trade-off between time and space is a recurring theme: a hash table speeds up lookup by using more memory.</p>
<p>A problem is tractable if it can be solved by a polynomial-time algorithm. Problems that require exponential time in the worst case are intractable for large inputs, even if small instances are manageable. The class P contains problems solvable in polynomial time; NP contains problems whose solutions can be verified in polynomial time. Whether P = NP is open, and NP-complete problems are the hardest in NP.</p>
<p>Some problems cannot be solved by any algorithm. The halting problem asks whether a program will halt on a given input, and Turing proved that no general algorithm can decide it. Undecidability is a limit of computation, not a limitation of current hardware. A practical answer should distinguish a problem that is hard but solvable from one that is provably unsolvable.</p>

<h3>Assembly language and the processor</h3>
<p>Assembly language is a human-readable representation of machine code. Each instruction has a mnemonic, such as LDA (load the accumulator), STA (store the accumulator), ADD, SUB, INP (input), OUT (output), BRA (branch always), BRZ (branch if zero) and HLT (halt), followed by an operand. An assembler translates the mnemonics into opcodes and addresses. Assembly is specific to a processor family, so a program written for one instruction set will not run on another.</p>
<p>Addressing modes determine how the operand is interpreted. Immediate addressing uses the value directly, often written with a hash. Direct addressing uses the operand as a memory address. Indirect addressing uses the operand as the address of the address, which allows pointers. Indexed addressing adds an index register to the operand, which is useful for arrays. The mode affects both the meaning of the instruction and the number of memory accesses.</p>
<p>A simple program to add two numbers might load the first into the accumulator, add the second, store the result, and halt. A loop uses a branch instruction and a counter, decrementing the counter and branching while it is not zero. The program counter holds the address of the next instruction, so a branch changes the program counter. Tracing assembly requires a table of the accumulator, the program counter and the relevant memory locations after each instruction.</p>
<p>Assembly is used for device drivers, embedded systems and performance-critical routines, where direct control of hardware and timing matters. High-level languages are more portable and easier to maintain, and compilers can optimise better than most hand-written assembly for complex code. The choice is a trade-off between control and productivity.</p>

<h3>Boolean algebra and logic</h3>
<p>Boolean algebra uses the values 0 and 1 and the operations AND (conjunction), OR (disjunction) and NOT (negation). The identity laws are A AND 1 = A and A OR 0 = A; the null laws are A AND 0 = 0 and A OR 1 = 1; the idempotent laws are A AND A = A and A OR A = A. The distributive laws are A AND (B OR C) = (A AND B) OR (A AND C) and A OR (B AND C) = (A OR B) AND (A OR C).</p>
<p>De Morgan's laws state that NOT(A AND B) = (NOT A) OR (NOT B) and NOT(A OR B) = (NOT A) AND (NOT B). They allow a circuit to be converted between AND-OR and NAND-NOR forms, which can reduce the number of gates. A truth table lists every combination of inputs and the corresponding output; two expressions are equivalent if their truth tables are identical. A Karnaugh map groups adjacent 1s to find a simplified sum-of-products expression.</p>
<p>A half adder adds two bits and produces a sum and a carry: sum = A XOR B, carry = A AND B. A full adder adds two bits and a carry-in, and can be built from two half adders and an OR gate. Adders are combined into a ripple-carry adder, where the carry propagates from one bit to the next; the propagation delay limits the speed, which is why carry-lookahead adders exist.</p>
<p>Sequential logic stores state. An SR latch can be built from two NOR gates, and a D flip-flop stores one bit on a clock edge. Registers are groups of flip-flops, and counters are registers with feedback logic. The distinction between combinational logic, whose output depends only on the current inputs, and sequential logic, whose output depends on history, is fundamental to processor design.</p>

<h3>Data modelling and normalisation</h3>
<p>A relational database stores data in relations, which are tables of rows and columns. A primary key uniquely identifies each row; a candidate key is any minimal set of columns that could serve as the primary key; a foreign key is a column that references a primary key in another table. Referential integrity ensures that a foreign key value matches an existing primary key or is null, which prevents orphaned records.</p>
<p>Normalisation reduces redundancy and update anomalies. First normal form requires atomic values and no repeating groups. Second normal form requires first normal form and no partial dependency on part of a composite key. Third normal form requires second normal form and no transitive dependency, where a non-key column depends on another non-key column. A relation in third normal form is usually easier to maintain, but it may require more joins.</p>
<p>Denormalisation deliberately reintroduces redundancy to speed up reads, which is common in data warehouses. The trade-off is between write complexity and read performance. A transaction is a sequence of operations that must be atomic, consistent, isolated and durable (ACID). Indexes speed up queries but add storage and slow down inserts and updates, so they should be chosen for the queries the system actually runs.</p>
<p>SQL is declarative. SELECT chooses columns, FROM chooses tables, WHERE filters rows, JOIN combines related tables, GROUP BY aggregates and ORDER BY sorts. An INNER JOIN returns matching rows; a LEFT JOIN returns all rows from the left table and matching rows from the right, with nulls where there is no match. A subquery can be used in WHERE or FROM, and a view is a saved query that behaves like a table.</p>

<h3>Worked example: Dijkstra and Boolean simplification</h3>
<p><strong>Question:</strong> (a) Trace Dijkstra's algorithm from A on the graph described above and give the shortest path to D. (b) Simplify the expression (A AND B) OR (A AND NOT B). (c) Simplify NOT(A OR B) using De Morgan's law. (d) Explain why Dijkstra's algorithm cannot handle a negative edge weight.</p>
<p><strong>Part (a):</strong> Start with distances A = 0 and all others infinity. Select A, relax its neighbours: B = 4, C = 2. Select C (distance 2), relax B to 3 and D to 10. Select B (distance 3), relax D to 8. Select D (distance 8). The shortest distance to D is 8, and the path is A &rarr; C &rarr; B &rarr; D. The final distances are A = 0, B = 3, C = 2, D = 8.</p>
<p><strong>Part (b):</strong> Factor out A: A AND (B OR NOT B). Since B OR NOT B = 1, the expression simplifies to A. The truth table confirms that the output equals A for every combination of A and B.</p>
<p><strong>Part (c):</strong> De Morgan gives NOT(A OR B) = (NOT A) AND (NOT B). This is the NOR function expressed as an AND of inversions. The result is useful because it can be built from a NAND gate with inverted inputs, or from a NOR gate directly.</p>
<p><strong>Part (d):</strong> Dijkstra finalises a vertex when it is selected, assuming no later path can be shorter. A negative edge could make a later path shorter than the finalised distance, so the assumption fails. An algorithm such as Bellman-Ford must be used instead, because it allows distances to be updated after a vertex has been processed.</p>

<h3>Common mistakes</h3>
<ul>
<li>Confusing a class with an object, or an abstract data type with its implementation.</li>
<li>Saying that a stack is first-in-first-out or a queue is last-in-first-out.</li>
<li>Using a binary search tree's O(log n) complexity without noting that it depends on balance.</li>
<li>Choosing an adjacency matrix for a sparse graph without considering its O(V&sup2;) space.</li>
<li>Running Dijkstra on a graph with negative weights.</li>
<li>Claiming that BFS finds the shortest path in a weighted graph.</li>
<li>Confusing a compiler with an interpreter, or saying a compiler executes the program.</li>
<li>Mixing up direct and indirect addressing.</li>
<li>Applying De Morgan's law without changing both the operator and the individual terms.</li>
<li>Normalising to third normal form while leaving a partial dependency in place.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> Explain the difference between an adjacency matrix and an adjacency list, and state when each is preferable.</p>
<p><strong>Answer:</strong> An adjacency matrix uses a V &times; V grid, so it uses O(V&sup2;) space but answers an edge query in O(1); it suits dense graphs. An adjacency list stores each vertex's neighbours, using O(V + E) space, and suits sparse graphs, but an edge query may take O(degree). The choice depends on density and the operations required.</p>
<p><strong>Question 2:</strong> A binary search tree is built by inserting 1, 2, 3, 4 and 5 in that order. What is its height, and what is the complexity of a search?</p>
<p><strong>Answer:</strong> Each new key is larger than the previous one, so the tree degenerates into a chain of height 5. A search is O(n) in the worst case, not O(log n), because the tree is unbalanced. A self-balancing tree would restore logarithmic height.</p>
<p><strong>Question 3:</strong> Simplify the Boolean expression A AND (A OR B).</p>
<p><strong>Answer:</strong> By absorption, A AND (A OR B) = A. If A is 1, the bracket is 1 and the result is 1; if A is 0, the result is 0. The expression does not depend on B.</p>
<p><strong>Question 4:</strong> Explain why the halting problem is undecidable.</p>
<p><strong>Answer:</strong> Turing showed that assuming a general halting decider leads to a contradiction: construct a program that halts exactly when the decider says it will not. No algorithm can decide halting for every program and input, so the problem is undecidable. This is a limit of computation, not of current technology.</p>
<p><strong>Question 5:</strong> A relation has columns StudentID, StudentName, CourseID and CourseName, with StudentID and CourseID forming the primary key. Explain why it is not in second normal form and how to fix it.</p>
<p><strong>Answer:</strong> StudentName depends only on StudentID, and CourseName depends only on CourseID, so both are partial dependencies on part of the composite key. Split the relation into Student(StudentID, StudentName), Course(CourseID, CourseName) and Enrolment(StudentID, CourseID). The enrolment table then has no non-key attributes, and the partial dependencies are removed.</p>

<h3>Revision routine that moves the grade</h3>
<p>Draw each data structure and label its operations and complexities. Trace every graph algorithm with a table of distances or a queue, not just the final path. Write assembly traces instruction by instruction, and simplify Boolean expressions with both algebra and a truth table so you can check yourself. For the comparison questions, write a sentence for each side and a sentence of judgement. Finish with a timed paper and review the command words: explain, compare, evaluate and justify each need a different shape of answer.</p>
`,
  },
  {
    topicSlug: "advanced-practical-programming",
    title: "A2 Computer Science (Edexcel): Advanced Programming",
    html: `
<h2>A2 Level Computer Science (Edexcel): Advanced Practical Programming</h2>
<p>Edexcel International A Level Computer Science (YCP01) Advanced Practical Programming and Problem-solving, unit WCP04, is worth 80 marks and 25% of the International A Level. It assesses advanced Python 3 programming, object-oriented and functional approaches, hash tables and graphs, and the testing and evaluation of a solution. The paper is practical: you may be asked to complete a class, trace a graph algorithm, or write tests for a function. This note covers the techniques, shows worked code, and explains how to evaluate a program rather than merely run it.</p>

<h3>What WCP04 asks of you</h3>
<p>The specification expects well-structured code that solves a problem, not just code that produces the right output for one example. You should be able to design a class, use inheritance and polymorphism appropriately, write pure functions, implement a hash table or graph, and justify a testing strategy. The evaluation marks reward specific judgements about correctness, efficiency, readability, robustness and maintainability.</p>
<ul>
<li>Design and use classes with attributes, methods, constructors and encapsulation.</li>
<li>Apply inheritance and polymorphism, and explain when composition is preferable.</li>
<li>Write pure functions and use higher-order functions such as map, filter and reduce.</li>
<li>Implement a hash table with collision handling and explain its complexity.</li>
<li>Represent graphs as adjacency lists or matrices and traverse them in Python.</li>
<li>Write unit tests with normal, boundary and erroneous data.</li>
<li>Debug and refactor a program without changing its behaviour.</li>
<li>Evaluate a solution against correctness, efficiency, readability and maintainability.</li>
</ul>

<h3>Object-oriented programming</h3>
<p>A class is a template for objects. It defines attributes, which hold state, and methods, which define behaviour. The constructor __init__ runs when an object is created and sets the initial attributes. The parameter self refers to the object being operated on, and every instance method must include it. An object is an instance of a class, with its own attribute values but shared methods.</p>
<pre>
class BankAccount:
    def __init__(self, owner, balance=0):
        if balance &lt; 0:
            raise ValueError("Balance cannot be negative")
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        if amount &lt;= 0:
            raise ValueError("Deposit must be positive")
        self.balance += amount
        return self.balance

    def withdraw(self, amount):
        if amount &lt;= 0:
            raise ValueError("Withdrawal must be positive")
        if amount &gt; self.balance:
            raise ValueError("Insufficient funds")
        self.balance -= amount
        return self.balance

    def __str__(self):
        return self.owner + ": " + str(self.balance)
</pre>
<p>Encapsulation keeps an object's state and the methods that change it together, and hides the implementation behind a public interface. Python does not enforce private attributes, but a leading underscore signals that an attribute is internal, and properties can validate access. The benefit is that the rest of the program depends on the interface rather than on the representation, so the representation can change without breaking callers.</p>
<p>Inheritance creates a new class from an existing one, reusing its attributes and methods. The child class can add attributes, override a method, or call the parent's version with super(). For example, a SavingsAccount can inherit from BankAccount and add an interest rate. Inheritance models an is-a relationship; composition, where an object contains another object, models a has-a relationship and is often more flexible.</p>
<pre>
class SavingsAccount(BankAccount):
    def __init__(self, owner, balance, rate):
        super().__init__(owner, balance)
        self.rate = rate

    def add_interest(self):
        self.balance = self.balance * (1 + self.rate)
        return self.balance
</pre>
<p>Polymorphism allows objects of different classes to respond to the same method call in their own way. If both BankAccount and SavingsAccount define a method called statement, a loop can call statement on a list of accounts without checking the type. This makes code extensible: a new account type can be added without changing the loop. Overriding a method in a child class is one form of polymorphism; method overloading is less relevant in Python because of its dynamic typing.</p>
<p>Abstraction means exposing only the essential features and hiding the details. A class that represents a stack can expose push and pop without revealing whether the underlying storage is a list or a linked list. The programmer using the class depends on the operations, not the implementation. Good abstractions make a program easier to understand and change.</p>

<h3>Functional programming</h3>
<p>A pure function returns the same output for the same input and has no side effects. It does not modify global variables, print, read a file or depend on the time. Pure functions are easy to test, safe to run in parallel and simple to reason about. A function that changes a list passed to it is not pure, even if it returns a value, because the caller's data has changed.</p>
<p>Higher-order functions take a function as an argument or return one. map applies a function to every element of an iterable, filter keeps the elements for which a predicate is true, and reduce combines the elements into a single value. In Python, these are built-ins or available from functools. A list comprehension is often more readable than map and filter, but the functional style makes the transformation explicit.</p>
<pre>
def square(x):
    return x * x

numbers = [1, 2, 3, 4, 5]
squares = list(map(square, numbers))
evens = list(filter(lambda x: x % 2 == 0, numbers))

from functools import reduce
total = reduce(lambda a, b: a + b, numbers, 0)
</pre>
<p>Immutability means a value cannot be changed after it is created. Tuples and strings are immutable in Python; lists and dictionaries are mutable. Functional programs prefer immutable data because it removes a class of bugs where one part of the program changes data another part is using. When a change is needed, a new value is created, which costs memory but makes the data flow explicit.</p>
<p>Recursion is the functional replacement for iteration. A recursive function has a base case and a recursive case that moves towards it. A recursive sum of a list is 0 for an empty list, otherwise the first element plus the sum of the rest. Recursion can be clearer for trees and divide-and-conquer, but deep recursion risks a stack overflow and may be slower than a loop in Python because of the call overhead.</p>

<h3>Hash tables in Python</h3>
<p>A hash table stores key-value pairs and uses a hash function to map a key to a bucket. Python's dict is a highly optimised hash table. The average complexity of lookup, insertion and deletion is O(1), but the worst case is O(n) when many keys collide. A good hash function distributes keys uniformly, and the table resizes when the load factor becomes too high, which keeps the buckets short.</p>
<pre>
class HashTable:
    def __init__(self, size=10):
        self.size = size
        self.buckets = [[] for _ in range(size)]

    def _index(self, key):
        return hash(key) % self.size

    def put(self, key, value):
        bucket = self.buckets[self._index(key)]
        for i, pair in enumerate(bucket):
            if pair[0] == key:
                bucket[i] = (key, value)
                return
        bucket.append((key, value))

    def get(self, key):
        bucket = self.buckets[self._index(key)]
        for stored_key, value in bucket:
            if stored_key == key:
                return value
        raise KeyError(key)
</pre>
<p>This implementation uses separate chaining: each bucket is a list of pairs, and a collision appends to the list. The average bucket length is the load factor, so keeping the number of entries close to the number of buckets keeps operations fast. The worst case is a hash function that sends every key to the same bucket, which turns the table into a linked list.</p>
<p>Open addressing is an alternative: on a collision, probe the next slot until a free one is found. Linear probing is simple but causes clustering; quadratic probing and double hashing reduce clustering. Deletion is trickier with open addressing because a removed slot can break a probe sequence, so a tombstone marker is used. Chaining is easier to implement and is a good default in an exam answer.</p>

<h3>Graphs in Python</h3>
<p>An adjacency list represents a graph as a dictionary from each vertex to a list of its neighbours. For a weighted graph, each neighbour is a pair of vertex and weight. The representation uses O(V + E) space and is efficient for sparse graphs. An adjacency matrix uses a list of lists and O(V&sup2;) space, which is simple but wasteful when most edges are absent.</p>
<pre>
graph = {
    "A": [("B", 4), ("C", 2)],
    "B": [("D", 5)],
    "C": [("B", 1), ("D", 8)],
    "D": []
}
</pre>
<p>Breadth-first search uses a queue and a visited set. It explores the start vertex, then all its neighbours, then their neighbours, and so on. In an unweighted graph it finds the shortest path by edge count. The visited set prevents the search from revisiting a vertex and looping forever in a graph with cycles. The predecessor dictionary records how each vertex was reached, so the path can be reconstructed.</p>
<pre>
from collections import deque

def bfs(graph, start):
    visited = {start}
    queue = deque([start])
    order = []
    while queue:
        vertex = queue.popleft()
        order.append(vertex)
        for neighbour in graph[vertex]:
            if neighbour not in visited:
                visited.add(neighbour)
                queue.append(neighbour)
    return order
</pre>
<p>Depth-first search uses a stack or recursion. It explores one branch as far as possible before backtracking, which is useful for cycle detection and topological sorting. A recursive DFS marks a vertex when it is first visited, then recurses on each unvisited neighbour. An iterative version uses an explicit stack and is safer for deep graphs.</p>
<p>Dijkstra's algorithm uses a priority queue to select the unvisited vertex with the smallest tentative distance. In Python, heapq provides a min-heap of (distance, vertex) pairs. When a shorter path to a vertex is found, the new pair is pushed; stale entries are ignored when popped. The algorithm is O((V + E) log V) with a binary heap and requires non-negative weights.</p>
<pre>
import heapq

def dijkstra(graph, start):
    distances = {vertex: float("inf") for vertex in graph}
    distances[start] = 0
    queue = [(0, start)]
    while queue:
        distance, vertex = heapq.heappop(queue)
        if distance &gt; distances[vertex]:
            continue
        for neighbour, weight in graph[vertex]:
            new_distance = distance + weight
            if new_distance &lt; distances[neighbour]:
                distances[neighbour] = new_distance
                heapq.heappush(queue, (new_distance, neighbour))
    return distances
</pre>

<h3>Testing and evaluation</h3>
<p>Unit testing checks one function or class in isolation. A test calls the code with a known input and compares the result with the expected output, usually with assert. Integration testing checks that components work together, system testing checks the whole program against the requirements, and acceptance testing checks that the user's needs are met. Black-box testing uses the specification without looking at the code; white-box testing uses knowledge of the implementation to choose paths.</p>
<p>Test data should include normal values, boundary values and erroneous values. For a function that accepts a mark from 0 to 100, normal data is 50, boundary data is 0 and 100, just inside the boundary is 1 and 99, and erroneous data is &minus;1, 101 and "abc". A test that only uses typical values can miss an off-by-one error at the boundary, which is one of the most common defects.</p>
<p>Test-driven development writes a failing test first, then the minimum code to pass it, then refactors. The cycle is red, green, refactor. It forces the programmer to define the expected behaviour before implementing it and produces a regression suite that protects later changes. The tests are part of the deliverable, not an afterthought, and they should be readable enough to serve as documentation.</p>
<p>Evaluation judges the solution, not the effort. Correctness asks whether it meets the requirements for all valid inputs. Efficiency asks whether the algorithms and data structures are appropriate for the expected input size. Readability asks whether names, structure and comments make the code understandable. Robustness asks whether invalid input and edge cases are handled. Maintainability asks whether the code can be changed without breaking other parts. Security and portability may also matter, depending on the context.</p>
<p>A good evaluation names a limitation and a concrete improvement. "The program works" is not an evaluation. "The linear search is O(n), which is acceptable for 100 records but would be too slow for 100,000; a dictionary would give O(1) average lookup" is an evaluation. The improvement should follow from the limitation, not be a generic list.</p>

<h3>Worked example: a class, a graph and tests</h3>
<p><strong>Question:</strong> (a) Write a SavingsAccount class that inherits from BankAccount, adds an interest rate, and provides add_interest. (b) Write a function that returns the shortest path in an unweighted graph using BFS. (c) List three tests for the withdraw method, including a boundary case and an erroneous case.</p>
<p><strong>Part (a):</strong> The class calls super().__init__ to set the owner and balance, stores the rate, and multiplies the balance by 1 + rate in add_interest. The constructor should validate that the rate is not negative. The class inherits deposit and withdraw, so it does not duplicate them.</p>
<p><strong>Part (b):</strong> Use a queue of (vertex, path) pairs, a visited set, and a loop that returns the path when the target is found. For each neighbour not visited, append the extended path. If the queue empties, return None. The path length is the number of edges, which is minimal in an unweighted graph.</p>
<p><strong>Part (c):</strong> A normal test withdraws 50 from a balance of 100 and expects 50. A boundary test withdraws the entire balance and expects 0; a second boundary test withdraws 0 and expects a ValueError. An erroneous test withdraws 150 from 100 and expects a ValueError, and another passes a negative amount and expects a ValueError. Each test states the input, the expected result and the reason.</p>
<pre>
def shortest_path(graph, start, target):
    from collections import deque
    queue = deque([(start, [start])])
    visited = {start}
    while queue:
        vertex, path = queue.popleft()
        if vertex == target:
            return path
        for neighbour in graph[vertex]:
            if neighbour not in visited:
                visited.add(neighbour)
                queue.append((neighbour, path + [neighbour]))
    return None
</pre>
<p>The function stores the path with each queue entry, which is simple but uses O(V&sup2;) memory in the worst case. A predecessor dictionary would use O(V) memory and reconstruct the path at the end, which is a better design for large graphs. The evaluation should mention this trade-off rather than presenting the first version as optimal.</p>

<h3>Common mistakes</h3>
<ul>
<li>Forgetting self in a method definition or when calling an attribute.</li>
<li>Using a mutable default argument, such as an empty list, and sharing it between calls.</li>
<li>Overriding a method without matching its parameters, so the polymorphism fails.</li>
<li>Using inheritance for a has-a relationship instead of composition.</li>
<li>Writing a function with side effects and calling it pure.</li>
<li>Assuming a hash table is always O(1) without considering collisions and load factor.</li>
<li>Forgetting the visited set in a graph traversal, causing an infinite loop.</li>
<li>Using Dijkstra with negative weights, or BFS for a weighted shortest path.</li>
<li>Testing only normal data and missing a boundary or erroneous case.</li>
<li>Evaluating a program by saying it works without naming a limitation or improvement.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> Explain the difference between encapsulation and abstraction.</p>
<p><strong>Answer:</strong> Encapsulation keeps state and the methods that operate on it together and restricts direct access to the state. Abstraction exposes only the essential operations and hides the implementation. A stack class encapsulates its storage and abstracts push and pop, so the user does not need to know whether the storage is a list or a linked list.</p>
<p><strong>Question 2:</strong> What is the output of list(map(lambda x: x * 2, [1, 2, 3]))?</p>
<p><strong>Answer:</strong> The output is [2, 4, 6]. map applies the lambda to each element, and list converts the iterator to a list.</p>
<p><strong>Question 3:</strong> A hash table has 10 buckets and 10 entries. Explain why lookups may be slower than expected.</p>
<p><strong>Answer:</strong> The load factor is 1, so collisions are likely and each bucket may contain several entries. A lookup may have to scan a bucket, which is O(n) in the worst case. Resizing the table or using a better hash function would reduce the average bucket length.</p>
<p><strong>Question 4:</strong> Write a test for a function that calculates the average of a list, including an empty-list case.</p>
<p><strong>Answer:</strong> assert average([2, 4, 6]) == 4.0 checks normal data. assert average([]) raises ValueError, or returns None, depending on the specification; the test must match the documented behaviour. A test with one element checks the boundary between empty and non-empty.</p>
<p><strong>Question 5:</strong> Explain why a BFS is preferable to a DFS for finding the shortest path in an unweighted graph.</p>
<p><strong>Answer:</strong> BFS explores vertices in order of distance from the start, so the first time it reaches the target it has used the fewest edges. DFS may reach the target by a long route before exploring a shorter one, so it does not guarantee the shortest path.</p>

<h3>Revision routine that moves the grade</h3>
<p>Write classes and graph algorithms from memory, then test them with boundary data. Keep a personal library of snippets for BFS, DFS, Dijkstra and a hash table, and know the complexity of each. Practise explaining a design choice in two sentences: what it gains and what it costs. For evaluation questions, use the headings correctness, efficiency, readability, robustness and maintainability. Finish with a timed paper and trace your code by hand before declaring it correct.</p>
`,
  },
];
