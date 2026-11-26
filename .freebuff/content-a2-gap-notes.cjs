// The shelf notes two cells were missing, written from each topic's own board
// statement and the nearest material already in the cell:
//
//   mathematics A2 (Cambridge)   6.2 Linear combinations of random variables
//   computer-science A2          15.1 processors / VMs, 15.2 boolean algebra,
//                                16.1 purposes of an operating system
//
// Applied by `node .freebuff/seed-missing-notes.cjs --module content-a2-gap-notes.cjs`,
// which scores every body with gate-notes-depth's own check() before it emits SQL.
module.exports = {
  notes: [
    {
      subject: "Mathematics",
      level: "A2",
      topicSlug: "linear-combinations-of-random-variables",
      title: "A Level Mathematics: Linear Combinations of Random Variables",
      content:
        "<h2>A Level Mathematics: Linear Combinations of Random Variables</h2>\n" +
        "<p>Adding, subtracting or scaling random variables produces another random variable, with its own mean and its own variance, and almost every question on this part of the specification is one of those two calculations followed by a normal probability. This note builds the combination from the two rules that govern it, expectation which always adds and variance which adds only when the variables are independent, and then applies them to sums, differences, scaled variables, Poisson counts and the mean of a sample.</p>\n" +
        "\n<h3>A combination is a random variable in its own right</h3>\n" +
        "<p>If X is the length of one component and Y is the length of another, then X + Y is the length of the assembly, and it is just as uncertain as its parts. It has a distribution of its own, an expectation, a variance, and in the cases examined here a shape inherited from X and Y. Writing T = X + Y is therefore not a change of notation but the definition of a new variable, and every question after it asks about T rather than about X or Y separately. The same is true of a difference such as X − Y, which is the amount by which one component exceeds another, and of a scaled variable such as 3X, which is three components laid end to end.</p>\n" +
        "<p>The two rules below are short enough to memorise, but they are not symmetric, and the asymmetry is what most of the marks test. Expectation adds for any pair of variables whatsoever; variance adds only when the variables are independent, and for a difference the variances still add rather than subtract. Everything else in the topic is one of those two facts applied with care.</p>\n" +
        "\n<h3>Expectation always adds</h3>\n" +
        "<p>For any random variables X and Y, whether independent or not, E(X + Y) = E(X) + E(Y). A constant shifts the mean and does not change the spread, so E(X + c) = E(X) + c, and a scale factor multiplies the mean, so E(aX) = a·E(X). Combining the three gives the general rule E(aX + bY + c) = a·E(X) + b·E(Y) + c, which covers every linear combination the specification asks for. There is no independence condition here and no squaring: the mean of a sum is the sum of the means because averages behave that way for any numbers, not only for random ones.</p>\n" +
        "<p>This is the rule that decides the first line of almost every solution. If X has mean 20 and Y has mean 15, then X + Y has mean 35, X − Y has mean 5, and 3X − 2Y has mean 3 × 20 − 2 × 15 = 30. A candidate who stops there has half the answer and no more: the mean says where the distribution sits, and the variance says how far it spreads, and a probability needs both.</p>\n" +
        "\n<h3>Variance adds only when the variables are independent</h3>\n" +
        "<p>For independent X and Y, Var(X + Y) = Var(X) + Var(Y). Scaling multiplies the variance by the square of the scale factor, Var(aX) = a²·Var(X), because a spread doubled is a spread twice as far from the mean in each direction. Together they give Var(aX + bY) = a²·Var(X) + b²·Var(Y), and the same expression holds for a difference: Var(aX − bY) = a²·Var(X) + b²·Var(Y), with a plus sign between the two terms.</p>\n" +
        "<p>The plus sign in a difference is the single most examined point in the topic. Subtracting a variable does not reduce the uncertainty, it increases it, because two independent errors can pull in opposite directions and the gap between two uncertain quantities is more variable than either of them. If X has variance 9 and Y has variance 4, then X − Y has variance 13, not 5, and its standard deviation is √13 = 3.61 rather than 3 − 2 = 1. Writing Var(X − Y) = Var(X) − Var(Y) is the mistake the examiner is looking for.</p>\n" +
        "<p>Independence is part of the rule, not decoration. When X and Y are not independent, Var(X + Y) = Var(X) + Var(Y) + 2Cov(X, Y), and the combination can be smaller or larger than the sum of the variances. Every question that expects the simple addition says the variables are independent, or describes measurements taken separately; a question that does not say so is either asking you to state the assumption or is testing whether you notice it is missing.</p>\n" +
        "\n<h3>Scaling a single variable</h3>\n" +
        "<p>Multiplication by a constant changes the mean by that constant and the variance by its square, so a variable in centimetres converted to metres is divided by 100, its mean divided by 100 and its variance divided by 10,000. This is why standardising a normal variable works: the transformation z = (x − mu)/σ subtracts the mean, which leaves the variance alone, and divides by the standard deviation, which scales the variance by 1/σ², so the result has mean 0 and variance 1. The standardisation is a linear combination with a = 1/σ and c = −mu/σ, and it is the same two rules applied twice.</p>\n" +
        "<p>Two cautions follow. A sum of n copies of the same variable is not the same as n times one copy: X + X is 2X only in the arithmetic sense, and if the two copies are independent readings then Var(X + X) = 2Var(X) while Var(2X) = 4Var(X). Questions about repeated independent measurements and questions about doubling a single measurement therefore have different answers, and the wording tells you which is which.</p>\n" +
        "\n<h3>Combining two normal variables</h3>\n" +
        "<p>If X and Y are independent normal variables then any linear combination of them is also normal, and its mean and variance come from the two rules above. That closure is what makes the topic work: you do not need a new distribution, only the mean and variance of the combination, after which the ordinary standardising step gives the probability. With X ~ N(20, 9) and Y ~ N(15, 4), the sum has mean 35 and variance 13, so X + Y ~ N(35, 13) and its standard deviation is 3.61.</p>\n" +
        "<p>A probability then follows mechanically. P(X + Y greater than 40) standardises to P(Z greater than (40 − 35)/3.61) = P(Z greater than 1.39) = 0.082, and the answer is a small probability because 40 is well above the mean of the sum. Notice that the variances were added before the square root was taken, and that the standard deviation, not the variance, is what divides. Using 13 in the denominator gives a z of 1.39/√13 too small and a probability that is plausible but wrong, which is why the two steps are written separately.</p>\n" +
        "\n<h3>The difference of two variables, and why its variance grows</h3>\n" +
        "<p>A difference is where the plus sign earns its marks. For independent X ~ N(20, 9) and Y ~ N(15, 4), the difference X − Y has mean 5 and variance 13, so P(X exceeds Y) is P(X − Y greater than 0) = P(Z greater than (0 − 5)/3.61) = P(Z greater than −1.39) = 0.918. The probability is high because the mean of the difference is five units in favour of X, and it is not certain because the difference is more variable than either component.</p>\n" +
        "<p>A scaled difference such as 3X − 2Y has mean 3 × 20 − 2 × 15 = 30 and variance 9 × 9 + 4 × 4 = 97, with standard deviation 9.85. Both coefficients are squared and neither sign is carried into the variance. Questions of this shape usually ask for the probability that the combination falls inside a tolerance, and the tolerance is symmetric about the mean, so the z values are plus and minus the same number and the answer is a difference of two cumulative probabilities.</p>\n" +
        "\n<h3>Combining Poisson variables</h3>\n" +
        "<p>If X ~ Po(3) and Y ~ Po(4) are independent counts of separate events, then X + Y ~ Po(7): the rates add and the sum is still Poisson. This is the counting version of the same adding rule, and it is the reason counts of arrivals from two sources can be pooled. The probability that the total is at most five is the sum of the Poisson probabilities for 0 to 5 with mean 7, which is 0.301, and the probability of an exact total uses the single Poisson term with mean 7.</p>\n" +
        "<p>The difference of two Poisson variables is not Poisson, and the specification does not expect you to treat it as one. A difference can be negative, which a Poisson variable cannot, so any question about a difference of counts is asking for a probability computed from the joint behaviour of the pair rather than from a new Poisson mean. A combination with unequal weights, such as 2X + Y, is not Poisson either, because the weights would have to be one for the rate to add cleanly; only the plain sum inherits the distribution.</p>\n" +
        "\n<h3>The sample mean as a combination</h3>\n" +
        "<p>The mean of n independent observations is a linear combination of them with every weight equal to 1/n, so its expectation is the population mean and its variance is σ²/n. The standard deviation of the sample mean, σ/√n, is the standard error, and the division by √n rather than by n is a direct consequence of squaring the scale factor: each observation contributes (1/n)²σ², and n of them give n·σ²/n² = σ²/n.</p>\n" +
        "<p>This is why a larger sample is more informative without being any less biased, and why quadrupling the sample halves the standard error. It also links the topic to the normal approximation for the mean: with a population standard deviation of 2.5 and a sample of 25, the mean has standard deviation 0.5, so a sample mean 1 unit above the population mean is two standard errors out and carries a probability of about 0.023 even though a single observation one unit out is commonplace.</p>\n" +
        "\n<h3>Worked example: two components and a tolerance</h3>\n" +
        "<p>Two rods are joined end to end. The first has length A ~ N(120, 4) and the second B ~ N(80, 2.25), in millimetres, and the lengths are measured independently. Find the distribution of the total length, the probability that it exceeds 205 mm, and the probability that it lies within 5 mm of its mean.</p>\n" +
        "<p>Step 1, the mean: E(A + B) = 120 + 80 = 200 mm, because expectation adds whether or not the variables are independent. Step 2, the variance: Var(A + B) = 4 + 2.25 = 6.25, because the lengths are independent, so the standard deviation is 2.5 mm and the total is N(200, 6.25). Step 3, the upper tail: z = (205 − 200)/2.5 = 2, so the probability of exceeding 205 mm is 0.0228. Step 4, the tolerance: 5 mm is exactly two standard deviations, so the probability of lying between 195 and 205 mm is P(−2 less than Z less than 2) = 0.954.</p>\n" +
        "<p>Step 5, a difference, because the question continues: find the probability that the first rod is more than 42 mm longer than the second. The difference A − B has mean 40 and variance 6.25, so z = (42 − 40)/2.5 = 0.8 and the probability is 0.212. Note that the variance of the difference is the same 6.25 as the variance of the sum: only the mean changed sign, which is the point the examiner is testing.</p>\n" +
        "<p>Step 6, a check on the arithmetic. The mean of the total must lie between the two component means and the standard deviation must be smaller than either component's spread added together, which it is: 2.5 is less than 2 + 1.5. A combination whose standard deviation came out larger than the sum of the parts, or smaller than the largest part, signals that a variance was squared twice or a coefficient forgotten.</p>\n" +
        "\n<h3>Exam-style questions and answers</h3>\n" +
        "<p>Question 1. X ~ N(10, 4) and Y ~ N(6, 3) are independent. Find the mean and variance of 2X − Y. Answer: E(2X − Y) = 2 × 10 − 6 = 14 and Var(2X − Y) = 4 × 4 + 3 = 19, so the standard deviation is 4.36. The coefficient 2 is squared and the minus sign becomes a plus in the variance.</p>\n" +
        "<p>Question 2. With the same variables, find P(X + Y greater than 18). Answer: X + Y has mean 16 and variance 7, so z = (18 − 16)/2.646 = 0.756 and the probability is 0.225.</p>\n" +
        "<p>Question 3. Explain why Var(X − Y) is not Var(X) − Var(Y). Answer: the difference of two independent variables is more variable than either, because the two can move in opposite directions and so the gap between them can be larger than either spread; formally the cross term 2Cov(X, Y) is zero and the two variances add. A variance cannot be negative, so a subtraction would also be impossible in general.</p>\n" +
        "<p>Question 4. Cartons have mass M ~ N(500, 36) grams and are packed in boxes of 12. State the distribution of the total mass, assuming the masses are independent. Answer: the total has mean 12 × 500 = 6000 g and variance 12 × 36 = 432, so the standard deviation is 20.8 g. Multiplication by 12 multiplies the variance by 144 and the standard deviation by 12, which is why the total's spread is 12 times one carton's.</p>\n" +
        "<p>Question 5. A machine fills bottles with volume V ~ N(1.00, 0.0004) litres. Find the probability that the mean volume of 16 bottles is below 0.995 litres. Answer: the sample mean has mean 1.00 and variance 0.0004/16 = 0.000025, so its standard deviation is 0.005 and z = (0.995 − 1.00)/0.005 = −1, giving a probability of 0.159.</p>\n" +
        "\n<h3>Typical mistakes and exam traps</h3>\n" +
        "<ul>" +
        "<li>Subtracting variances for a difference. The variances always add for independent variables, whatever the signs in the expression.</li>" +
        "<li>Forgetting to square the coefficient. Var(3X) is 9Var(X), not 3Var(X), and forgetting this changes the answer by a factor of three in the variance.</li>" +
        "<li>Dividing by the variance instead of the standard deviation when standardising. The z score uses the square root of the combined variance.</li>" +
        "<li>Adding standard deviations instead of variances. Standard deviations combine in quadrature, so two components of 3 and 4 give 5, not 7.</li>" +
        "<li>Treating a difference of Poisson variables as Poisson. The rate rule applies to sums of counts only.</li>" +
        "<li>Assuming independence without saying so. If the question does not state it, either state it as an assumption or use the covariance form.</li>" +
        "<li>Confusing the variance of a sum of n observations with the variance of n times one observation; the first is nσ², the second is n²σ².</li>" +
        "<li>Giving the mean of a combination as the answer to a probability question. The mean locates the distribution, it does not give a probability.</li>" +
        "</ul>\n" +
        "\n<h3>Equations and symbols</h3>\n" +
        "<table><tr><th>Result</th><th>Condition</th><th>What it gives</th></tr>" +
        "<tr><td>E(aX + bY + c) = aE(X) + bE(Y) + c</td><td>always</td><td>the mean of the combination</td></tr>" +
        "<tr><td>Var(aX + bY) = a²Var(X) + b²Var(Y)</td><td>X and Y independent</td><td>the variance of the combination</td></tr>" +
        "<tr><td>Var(aX − bY) = a²Var(X) + b²Var(Y)</td><td>X and Y independent</td><td>the variance still adds</td></tr>" +
        "<tr><td>X + Y ~ N(mu1 + mu2, s1² + s2²)</td><td>X, Y independent normal</td><td>the distribution of the sum</td></tr>" +
        "<tr><td>X + Y ~ Po(l1 + l2)</td><td>X, Y independent Poisson</td><td>the distribution of the total count</td></tr>" +
        "<tr><td>Var(X-bar) = s²/n</td><td>observations independent</td><td>the variance of a sample mean</td></tr></table>\n" +
        "<h3>Revision checklist</h3>\n" +
        "<ul>" +
        "<li>State the mean and variance of the combination before any probability.</li>" +
        "<li>Check whether the question says the variables are independent.</li>" +
        "<li>Square every coefficient when it enters a variance.</li>" +
        "<li>Keep the plus sign for a difference of independent variables.</li>" +
        "<li>Take the square root last, and only when standardising.</li>" +
        "<li>Identify the combination the question is really asking about.</li>" +
        "<li>Write the distribution of the combination as a normal with its mean and variance.</li>" +
        "<li>Standardise with the standard deviation of the combination, not of a component.</li>" +
        "<li>Use the symmetry of the normal curve for a tolerance band.</li>" +
        "<li>For counts, add the rates only when the sum is a plain sum.</li>" +
        "<li>For a sample mean, divide the variance by the sample size.</li>" +
        "<li>Check that the combined standard deviation is plausible against the parts.</li>" +
        "<li>Quote probabilities to three significant figures unless told otherwise.</li>" +
        "<li>Name the variables you introduce, so the marker can follow the substitution.</li>" +
        "<li>Answer the question asked, in context, rather than restating the mean.</li>" +
        "</ul>",
    },
    {
      subject: "Computer Science",
      level: "A2",
      topicSlug: "processors-and-virtual-machines",
      title: "A Level Computer Science: Processors, Parallel Processing and Virtual Machines",
      content:
        "<h2>A Level Computer Science: Processors, Parallel Processing and Virtual Machines</h2>\n" +
        "<p>This topic looks at the processor from three directions: how its instruction set is designed, how more than one piece of work is kept in flight at once, and how one physical machine can present itself as several independent computers. The three ideas are linked by the same trade-off, since every technique here buys throughput or flexibility with some combination of complexity, cost and the risk that a program cannot use the extra capacity at all.</p>\n" +
        "\n<h3>What the topic is about</h3>\n" +
        "<p>A processor executes instructions taken from memory, one after another in the simple model, and everything in this topic is a departure from that simple model. The instruction set decides how much each instruction does, pipelining and multiple cores decide how many instructions are in progress at once, and virtualisation decides how many operating systems share the same hardware. The questions are therefore always comparative: what is gained, what is paid, and when does the gain fail to appear.</p>\n" +
        "\n<h3>RISC and CISC instruction sets</h3>\n" +
        "<p>A reduced instruction set computer has a small set of simple instructions, each of a fixed length, each taking about one clock cycle, with few addressing modes and with arithmetic performed only on values already in registers, so memory is reached by separate load and store instructions. A complex instruction set computer has a large set of instructions of variable length, many addressing modes, and instructions that can operate directly on memory and may take several cycles, often implemented in microcode.</p>\n" +
        "<table><tr><th>Feature</th><th>RISC</th><th>CISC</th></tr>" +
        "<tr><td>Instruction set size</td><td>small, simple</td><td>large, specialised</td></tr>" +
        "<tr><td>Instruction length</td><td>fixed</td><td>variable</td></tr>" +
        "<tr><td>Cycles per instruction</td><td>usually one</td><td>often several</td></tr>" +
        "<tr><td>Addressing modes</td><td>few</td><td>many</td></tr>" +
        "<tr><td>Memory access</td><td>load and store only</td><td>operands may be in memory</td></tr>" +
        "<tr><td>Registers</td><td>many</td><td>fewer</td></tr>" +
        "<tr><td>Work for the compiler</td><td>more</td><td>less</td></tr>" +
        "<tr><td>Typical use</td><td>mobile and embedded devices</td><td>desktop and server systems</td></tr></table>\n" +
        "<p>The consequence of a fixed instruction length is that the next instruction can be decoded before the current one finishes, which is what makes a deep pipeline practical, and the consequence of a small set is that the hardware is simpler, uses less power and leaves room for more registers. The cost is that a program needs more instructions to do the same work, so the code is larger and the compiler has to optimise harder. A CISC machine can express a complex operation in one instruction, which keeps the program short and suits hand-written assembly, but the decoding is more complicated and the instructions are harder to overlap.</p>\n" +
        "\n<h3>Pipelining</h3>\n" +
        "<p>Pipelining divides the execution of an instruction into stages, typically fetch, decode, execute, memory access and write back, and lets different instructions occupy different stages in the same cycle. In the ideal case a five-stage pipeline completes one instruction per cycle once it is full, instead of one every five cycles, so throughput rises roughly fivefold while the time for one instruction to pass through stays the same.</p>\n" +
        "<p>The ideal is broken by hazards. A data hazard occurs when an instruction needs a result that the previous instruction has not yet written back, which is handled by forwarding the value as soon as it exists or by stalling the pipeline. A control hazard occurs at a branch, because the next instruction is not known until the branch is decided, and the usual remedies are to predict the branch, to fetch both paths, or to accept the delay. A structural hazard occurs when two instructions need the same hardware in the same cycle. A pipeline therefore improves throughput, not latency, and a program full of unpredictable branches gains much less than a long straight-line calculation.</p>\n" +
        "\n<h3>Parallel processing</h3>\n" +
        "<p>Parallel processing performs more than one computation at the same time, and the levels at which it can happen are worth distinguishing. Multiple cores on one chip each run their own instruction stream and share memory. Multiple threads within a process give the appearance of concurrency and can be spread across cores. Vector and graphics processors apply one operation to many data items at once, which suits images, simulation and machine learning. A cluster of separate machines connected by a network extends the same idea across hardware that does not share memory at all.</p>\n" +
        "<p>What all of them require is that the work can be divided. A task that depends on its own previous result, such as adding a long list of numbers in order, cannot be split without changing what is computed, while a task that applies the same rule to a thousand independent items divides perfectly. The programmer has to expose the division explicitly, which is why the same hardware runs one program faster and another no faster at all.</p>\n" +
        "\n<h3>Why speed-up is never proportional</h3>\n" +
        "<p>Doubling the cores does not halve the time, for four reasons that are worth naming in an answer. Some part of the work is inherently serial and cannot be shared, so that fraction sets a ceiling on the speed-up however many cores are added. The parts have to communicate and synchronise, and the cost of that grows as the pieces get smaller. Shared memory bandwidth becomes a bottleneck once several cores want data at once, so the cores wait on the memory rather than on the arithmetic. And power and heat limit how many cores can run at full speed in one package, which is why processors now add cores rather than raising the clock.</p>\n" +
        "<p>There is also a software cost. A program written for one core has to be rewritten to use several, the rewrite introduces races and deadlocks that were impossible before, and testing becomes harder because a fault may appear only in one particular interleaving. An examination answer that says parallel processing is always faster has missed the point of the topic.</p>\n" +
        "\n<h3>Virtual machines</h3>\n" +
        "<p>A virtual machine is a software environment that behaves like a complete computer: it has virtualised processors, memory, storage and network interfaces, and it runs its own operating system. The physical machine it runs on is the host, the operating system inside it is the guest, and the layer that creates and manages the guests is the hypervisor or virtual machine monitor.</p>\n" +
        "<p>A type 1 hypervisor runs directly on the hardware, with no host operating system beneath it, and is what a data centre uses because it is faster and smaller. A type 2 hypervisor runs as an application on a host operating system, which is convenient on a laptop for testing but adds the host's overhead to everything the guest does. Full virtualisation presents hardware similar enough that an unmodified guest can run; emulation interprets each instruction of a different architecture, which is far slower but allows software for one kind of processor to run on another.</p>\n" +
        "<table><tr><th>Type</th><th>Runs on</th><th>Typical use</th><th>Trade-off</th></tr>" +
        "<tr><td>Type 1</td><td>the hardware directly</td><td>servers and data centres</td><td>fast, but needs dedicated hardware and management</td></tr>" +
        "<tr><td>Type 2</td><td>a host operating system</td><td>developers' laptops, testing</td><td>easy to install, but slower and dependent on the host</td></tr></table>\n" +
        "\n<h3>Why virtual machines are used, and what they cost</h3>\n" +
        "<p>The benefits are consolidation, isolation, portability and control. Several guests can share one physical server, so hardware is not left idle. A fault or a security breach inside one guest is contained, because the guest cannot see the host's memory or the other guests. A guest is a set of files, so it can be copied, backed up, moved to another host or rolled back to a snapshot taken before an upgrade. Legacy software that needs an old operating system can be kept running beside current systems without keeping a separate machine. A malware analyst can detonate a sample in a guest and discard it.</p>" +
        "<p>The costs are equally concrete. Every guest carries its own operating system, so memory and storage are consumed many times over, and the hypervisor itself adds overhead to privileged operations. Guests contend for the same physical resources, so one busy guest can degrade the others unless limits are set, and a fault in the hypervisor affects every guest at once. Licensing may charge per guest, hardware that needs direct access, such as a graphics card for gaming, is awkward to share, and the extra layer has to be patched and managed like any other system.</p>\n" +
        "\n<h3>Worked example: choosing a design</h3>\n" +
        "<p>A school runs thirty ageing desktop computers in a laboratory, each with its own operating system and applications, and the machines are replaced every four years. A proposal is to buy one powerful server and give each student a virtual machine hosted on it, accessed from a thin client.</p>\n" +
        "<p>Step 1, identify the workload. Word processing and web browsing are many small independent tasks, so they parallelise well across cores and across guests. Step 2, choose the virtualisation layer: a type 1 hypervisor, because the server exists to run guests and there is no reason to pay for a host operating system as well. Step 3, count the resources: thirty guests each needing 2 GB of memory require 60 GB, plus memory for the hypervisor, so the server needs substantially more than 64 GB to leave headroom for peaks.</p>" +
        "<p>Step 4, identify the benefits that matter here: one machine to patch and back up, a snapshot to restore after a student damages a guest, and a guest image that can be rolled out to a new server later. Step 5, identify the risks: the server is a single point of failure for the whole laboratory, the network now carries every screen update, and thirty simultaneous video streams would contend for the same graphics hardware. Step 6, state the recommendation with its condition, which is what the question is really asking for: the design is a good fit provided the server is specified with memory and storage headroom, the network is sized for the traffic, and a second host is available so that a failure does not close the laboratory.</p>\n" +
        "\n<h3>Exam-style questions and answers</h3>\n" +
        "<p>Question 1. State two differences between RISC and CISC processors. Answer: a RISC processor has a small instruction set with fixed-length instructions, while a CISC processor has a large set with variable-length instructions; and a RISC processor performs arithmetic only on registers, reaching memory through separate load and store instructions, while a CISC processor allows instructions to operate directly on memory.</p>\n" +
        "<p>Question 2. Explain how pipelining increases the number of instructions completed per second. Answer: each instruction is split into stages, and while one instruction is being executed another is being decoded and a third fetched, so once the pipeline is full a completed instruction leaves every cycle instead of every five cycles; the time for one instruction to pass through is unchanged, so throughput rises but latency does not.</p>\n" +
        "<p>Question 3. Explain why adding cores may not reduce the run time of a program. Answer: part of the program may be inherently serial, so that fraction cannot be shared and limits the speed-up; the parallel parts must communicate and synchronise, which costs time that grows as the work is divided more finely; and the cores may contend for shared memory bandwidth, so they wait for data rather than computing.</p>\n" +
        "<p>Question 4. Describe the role of a hypervisor. Answer: it creates and manages virtual machines, allocating physical processor time, memory, storage and network access to each guest, and it keeps guests isolated from one another and from the host, so that a guest behaves as though it owned the hardware.</p>\n" +
        "<p>Question 5. Give two benefits and one drawback of replacing ten physical servers with ten virtual machines on one host. Answer: benefits include consolidation, since hardware is no longer idle, and snapshots, so a failed upgrade can be rolled back; the drawback is that the host is a single point of failure, so a fault there stops all ten guests at once.</p>\n" +
        "\n<h3>Typical mistakes and exam traps</h3>\n" +
        "<ul>" +
        "<li>Saying pipelining makes each instruction faster. It raises throughput; an individual instruction still takes the same number of cycles.</li>" +
        "<li>Describing parallel processing as always faster. Serial dependencies, synchronisation and memory contention all limit the gain.</li>" +
        "<li>Confusing a virtual machine with an emulator. Emulation interprets a different instruction set and is much slower; virtualisation shares the same architecture.</li>" +
        "<li>Confusing the host with the guest. The host is the physical machine and its operating system, the guest is the virtualised one.</li>" +
        "<li>Listing benefits of virtualisation without a cost. Every answer is comparative, so a mark is usually reserved for the drawback.</li>" +
        "<li>Saying a RISC processor has fewer instructions in a program. It has a smaller instruction set, so a program usually needs more instructions.</li>" +
        "<li>Treating more cores as more clock speed. Cores add capacity for independent work, not a faster single thread.</li>" +
        "<li>Forgetting that the hypervisor is software. It consumes resources and must itself be patched.</li>" +
        "</ul>\n" +
        "\n<h3>Revision checklist</h3>\n" +
        "<ul>" +
        "<li>Define RISC and CISC by instruction set size, length and addressing modes.</li>" +
        "<li>Give one advantage and one disadvantage of each design.</li>" +
        "<li>Name the stages of a pipeline in order.</li>" +
        "<li>Explain throughput against latency.</li>" +
        "<li>Name the three kinds of pipeline hazard.</li>" +
        "<li>Describe two levels at which parallelism can be exploited.</li>" +
        "<li>Give three reasons speed-up is below the number of cores.</li>" +
        "<li>Define host, guest and hypervisor.</li>" +
        "<li>Distinguish type 1 from type 2 virtualisation.</li>" +
        "<li>Give three benefits of virtual machines in a data centre.</li>" +
        "<li>Give three costs or risks of the same design.</li>" +
        "<li>Distinguish virtualisation from emulation.</li>" +
        "<li>Link a design choice to the workload it suits.</li>" +
        "<li>State a recommendation with the condition that makes it sound.</li>" +
        "<li>Answer comparatively, with the trade-off named.</li>" +
        "</ul>",
    },
    {
      subject: "Computer Science",
      level: "A2",
      topicSlug: "boolean-algebra-and-logic-circuits",
      title: "A Level Computer Science: Boolean Algebra and Logic Circuits",
      content:
        "<h2>A Level Computer Science: Boolean Algebra and Logic Circuits</h2>\n" +
        "<p>Boolean algebra is the arithmetic of true and false, and a logic circuit is that algebra built out of gates. This note covers the identities that let an expression be simplified, the Karnaugh map that does the same job visually, the standard combinational circuits that are assembled from gates, and the sequential circuits that remember a value between clock pulses. Every worked step ends with a circuit that can be drawn directly from the expression, because that is what the examination asks for.</p>\n" +
        "\n<h3>What the statement asks for</h3>\n" +
        "<p>The specification expects three connected skills. You must be able to read a logic circuit and write the Boolean expression it computes, and write the truth table of that expression. You must be able to simplify an expression, either with the algebraic laws or with a Karnaugh map, and justify the simplification. And you must be able to describe and use the standard circuits, the half adder, the full adder, the SR latch and the D-type flip-flop, recognising which of them is combinational and which stores state. All three skills are examined together in a single question more often than separately.</p>\n" +
        "\n<h3>Gates and their truth tables</h3>\n" +
        "<p>An AND gate outputs 1 only when both inputs are 1, an OR gate outputs 1 when either input is 1, and a NOT gate inverts its single input. A NAND gate is an AND followed by a NOT, a NOR gate an OR followed by a NOT, and an XOR gate outputs 1 when the inputs differ and 0 when they are the same. NAND and NOR are called universal gates because either one alone can build all the others, which is why hardware is often described in terms of them.</p>\n" +
        "<table><tr><th>A</th><th>B</th><th>A AND B</th><th>A OR B</th><th>A XOR B</th><th>A NAND B</th><th>A NOR B</th></tr>" +
        "<tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td></tr>" +
        "<tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td></tr>" +
        "<tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td></tr>" +
        "<tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td></tr></table>\n" +
        "<p>A truth table with n inputs has 2 to the power n rows, and the rows are conventionally written in binary counting order so that no combination is missed. Reading a circuit into an expression is done by naming the output of each gate in turn, working from the inputs towards the final output, so that the expression is assembled rather than guessed.</p>\n" +
        "\n<h3>The identities worth knowing</h3>\n" +
        "<p>The laws fall into a few families. The commutative laws say A + B = B + A and A·B = B·A, and the associative laws allow brackets to be moved in a chain of the same operator. The distributive laws are A·(B + C) = A·B + A·C and A + (B·C) = (A + B)·(A + C), the second of which has no counterpart in ordinary arithmetic and is the one candidates forget. The identity and null laws are A + 0 = A, A·1 = A, A + 1 = 1 and A·0 = 0.</p>" +
        "<p>The idempotent laws give A + A = A and A·A = A, and the complement laws give A + not-A = 1 and A·not-A = 0. Double negation returns the original variable. The absorption laws, A + A·B = A and A·(A + B) = A, are the ones that remove a term outright, and the redundancy law A + not-A·B = A + B is the one that unlocks most simplifications that look stuck. De Morgan's laws convert between the two forms: the complement of A·B is not-A + not-B, and the complement of A + B is not-A·not-B, so a NAND is an OR of inverted inputs and a NOR is an AND of inverted inputs.</p>" +
        "\n<h3>Simplifying algebraically</h3>\n" +
        "<p>Simplify F = not-A·B + A·B. Both terms contain B, so the distributive law gives B·(not-A + A), the complement law makes the bracket 1, and the identity law leaves F = B. The expression was a long way of writing one variable. Simplify F = A·not-B + A·B + not-A·B by pairing the first two terms, which give A, and pairing the second and third, which give B, so that F = A + B; the term A·B has been used twice, which is allowed because in Boolean algebra a term may be repeated without changing the value.</p>" +
        "<p>A more demanding case: F = A·B + not-A·C + B·C. The first two terms cannot be combined, but the third is redundant, because whenever B and C are both 1 the expression is already 1 through one of the first two terms. Adding the consensus term in reverse, F = A·B + not-A·C + B·C·(A + not-A), expands to A·B + not-A·C + A·B·C + not-A·B·C, and each of the last two is absorbed by one of the first two, leaving F = A·B + not-A·C. Recognising a consensus term is faster than expanding, and either route is accepted.</p>\n" +
        "\n<h3>Karnaugh maps</h3>\n" +
        "<p>A Karnaugh map arranges the truth table in a grid whose rows and columns are labelled in Gray code, so that neighbouring cells differ in exactly one variable. Cells containing a 1 are grouped into rectangles of 1, 2, 4, 8 or 16 cells, each group as large as possible, and each group contributes one product term containing only the variables that do not change across the group. Groups may wrap around the edges of the map, and a cell may belong to more than one group if that makes the groups larger.</p>" +
        "<p>Two rules decide the answer. Every 1 must be covered by at least one group, and no group may contain a 0. A group of four removes two variables, a group of two removes one, and a single ungrouped cell keeps every variable. Don't-care conditions, written as X, may be treated as 1 or as 0, whichever makes the groups larger, and they must never be invented where the specification does not allow them. A map that produces the same expression as the algebraic simplification is the check that both are right.</p>\n" +
        "\n<h3>From expression to circuit, and back</h3>\n" +
        "<p>Drawing a circuit from an expression is mechanical once the order of operations is respected: NOT binds tightest, then AND, then OR, unless brackets say otherwise. Each AND becomes a gate whose inputs are its operands, each OR gathers the results, and an inverted variable is drawn as a NOT on its input line. A circuit with three levels of gates can often be redrawn with two after simplification, which is the point of simplifying at all.</p>\n" +
        "<p>Reading a circuit back into an expression is the same process in reverse, and the reliable method is to label every gate output with a letter and write its expression beside it. A final gate whose inputs are two intermediate expressions then gives the answer by substitution, and the substitution is what earns the method marks even if the final simplification slips.</p>\n" +
        "\n<h3>Adders</h3>\n" +
        "<p>A half adder adds two bits and produces a sum and a carry. The sum is A XOR B, because the total is 1 when exactly one input is 1, and the carry is A AND B, because a carry is generated only when both inputs are 1. Its limitation is that it has no input for a carry arriving from a less significant column, so it can add only the two least significant bits of a multi-bit number.</p>" +
        "<p>A full adder adds three bits, the two operands and an incoming carry. Its sum is A XOR B XOR Cin, and its carry out is A·B + Cin·(A XOR B), which is the majority of the three inputs. Two half adders and an OR gate build one, which is why an n-bit adder is a chain of full adders with each carry out feeding the next carry in. The chain is simple but the carry must ripple through every stage, which is why real processors use faster carry schemes; the principle is what the specification asks for.</p>\n" +
        "\n<h3>Sequential circuits: the SR latch and the D-type flip-flop</h3>\n" +
        "<p>Everything so far is combinational: the output depends only on the present inputs. A sequential circuit also depends on its previous state, so it can store one bit, and it is built by feeding an output back to an input. A NOR SR latch has two cross-coupled NOR gates, with S setting the output Q to 1 and R resetting it to 0; when both inputs are 0 the latch holds whatever it last stored, and the combination S = 1 with R = 1 is invalid because it forces both outputs to 0 and the state on release is unpredictable.</p>" +
        "<p>A D-type flip-flop removes that ambiguity by having a single data input and a clock. On the active edge of the clock the value at D is copied to Q, and between edges the output holds. That makes it the building block of a register, of a counter and of memory, because a row of them stores a word and updates it in step with the clock. The distinction to state in an answer is that a latch is level-sensitive and transparent while its enable is high, whereas a flip-flop is edge-triggered and changes only at the clock edge.</p>\n" +
        "\n<h3>Worked example: a majority circuit</h3>\n" +
        "<p>A circuit is to output 1 when at least two of three inputs A, B and C are 1, which is the carry-out function of a full adder. Step 1, read the requirement into a truth table: of the eight rows, four have two or three ones, namely 011, 101, 110 and 111. Step 2, write the sum of products from those rows: F = not-A·B·C + A·not-B·C + A·B·not-C + A·B·C.</p>" +
        "<p>Step 3, simplify. Group the first and last terms to give B·C, the second and last to give A·C, and the third and last to give A·B, since A·B·C may be reused. The result is F = A·B + A·C + B·C, the majority function. Step 4, check it against a row: with A = 1, B = 1, C = 0, the first term is 1, so F = 1, which agrees with the truth table. With A = 1, B = 0, C = 0 all three terms are 0, so F = 0, which also agrees.</p>" +
        "<p>Step 5, draw it: three AND gates, one for each pair, feeding a single three-input OR gate, giving a two-level circuit of four gates where the unsimplified expression needed four three-input AND gates and one four-input OR. Step 6, say what the simplification bought: fewer gates, fewer inputs, a shorter propagation delay and a smaller chip area, which is the reason simplification is worth marks at all. Step 7, note the alternative: a Karnaugh map with A and B as rows and C as columns, or the three-variable map with the 1s in adjacent cells, produces the same three pairs by inspection.</p>\n" +
        "\n<h3>Exam-style questions and answers</h3>\n" +
        "<p>Question 1. Simplify F = A·B + A·not-B. Answer: factor out A to get A·(B + not-B), the bracket is 1 by the complement law, so F = A.</p>\n" +
        "<p>Question 2. Apply De Morgan's law to the expression not-(A·B), and state the gate that implements it. Answer: not-(A·B) = not-A + not-B, which is a NAND function and is implemented by a NAND gate, equivalently by an OR gate fed by two NOT gates.</p>\n" +
        "<p>Question 3. Explain why a half adder cannot be used for every column of a multi-bit addition. Answer: it has no input for a carry from the previous column, so it can add only the least significant column, where no carry arrives; every other column needs a full adder with three inputs.</p>\n" +
        "<p>Question 4. State the difference between a combinational and a sequential circuit, with one example of each. Answer: the output of a combinational circuit depends only on its present inputs, for example a half adder, while the output of a sequential circuit depends also on its stored state, for example a D-type flip-flop.</p>\n" +
        "<p>Question 5. A Karnaugh map for a three-variable function has 1s in the four cells corresponding to C = 1. Write the simplified expression and explain the answer. Answer: the four cells form one group covering every combination of A and B while C stays 1, so the expression is F = C; the two variables that change across the group are eliminated and only the one that does not change survives.</p>\n" +
        "\n<h3>Typical mistakes and exam traps</h3>\n" +
        "<ul>" +
        "<li>Writing the rows of a truth table in an arbitrary order, so a combination is missed or duplicated.</li>" +
        "<li>Treating OR as addition of numbers, so that 1 + 1 is written as 2; in Boolean algebra 1 + 1 = 1.</li>" +
        "<li>Applying De Morgan by inverting the operands without also changing the operator, or the reverse.</li>" +
        "<li>Dropping brackets when substituting a negated expression into a larger one.</li>" +
        "<li>Grouping a 0 into a Karnaugh map group, or leaving a 1 uncovered.</li>" +
        "<li>Forgetting that Karnaugh groups wrap around the edges of the map.</li>" +
        "<li>Describing a latch and a flip-flop as the same device; one is level-sensitive, the other edge-triggered.</li>" +
        "<li>Giving the carry of a half adder as A XOR B, which is the sum, not the carry.</li>" +
        "<li>Drawing a circuit without the inversion on an input that the expression negates.</li>" +
        "<li>Simplifying an expression into one that no longer matches the truth table; a single checked row catches this.</li>" +
        "</ul>\n" +
        "\n<h3>Revision checklist</h3>\n" +
        "<ul>" +
        "<li>Write a truth table in binary counting order.</li>" +
        "<li>Name each gate from its truth table, including NAND, NOR and XOR.</li>" +
        "<li>State the two De Morgan laws accurately.</li>" +
        "<li>Use the distributive law in both directions.</li>" +
        "<li>Apply absorption and redundancy to remove a term.</li>" +
        "<li>Simplify a four-term expression algebraically.</li>" +
        "<li>Group a Karnaugh map into the largest possible rectangles.</li>" +
        "<li>Read a simplified expression from a map, naming the variable eliminated.</li>" +
        "<li>Draw a circuit from an expression, respecting the order of operations.</li>" +
        "<li>Write the sum and carry expressions for a half adder and a full adder.</li>" +
        "<li>Explain the difference between combinational and sequential logic.</li>" +
        "<li>Describe the SR latch and its invalid input.</li>" +
        "<li>Describe the D-type flip-flop and its clock edge.</li>" +
        "<li>Check a simplification against one row of the truth table.</li>" +
        "<li>Say what simplification buys: fewer gates, shorter delay, smaller area.</li>" +
        "</ul>",
    },
    {
      subject: "Computer Science",
      level: "A2",
      topicSlug: "operating-systems",
      title: "A Level Computer Science: Purposes of an Operating System",
      content:
        "<h2>A Level Computer Science: Purposes of an Operating System</h2>\n" +
        "<p>An operating system is the software that stands between the user and the hardware, and this topic is about the purposes it serves rather than about any one product. It manages processes, memory, files, devices and users, it provides the interface through which everything else is reached, and it enforces the rules that stop one program from damaging another. The examination asks what each of those jobs involves, how a policy is chosen, and what goes wrong when the resource is scarce.</p>\n" +
        "\n<h3>What an operating system is for</h3>\n" +
        "<p>The purposes can be listed and then expanded: to manage the hardware, to provide a user interface, to manage memory and secondary storage, to schedule processes and share the processor, to manage input and output devices, to manage files, to provide security and access control, and to provide a platform on which application software can run. Every one of those is a service to two audiences at once, since the hardware needs to be driven efficiently while the user needs the machine to appear simple and reliable.</p>\n" +
        "<p>The simplicity is the part candidates underestimate. A program does not open a file by computing disk addresses; it asks the operating system for a named file and is given a handle. The abstraction hides the device, which is why the same program works on different hardware, and it also makes the access checkable, since every request passes through the layer that knows who is asking.</p>\n" +
        "\n<h3>Process management and scheduling</h3>\n" +
        "<p>A process is a program in execution together with its state: its code, its data, its registers and its program counter. The operating system creates processes, allocates processor time to them, saves and restores their state on a context switch, and terminates them. Scheduling decides which ready process runs next, and the choice is a policy rather than a mechanical rule.</p>" +
        "<p>First come first served runs processes in arrival order, which is simple and fair in the sense of being predictable, but a long job at the front delays everything behind it. Shortest job first picks the process with the least work remaining, which minimises average waiting time when the estimates are right, but it needs those estimates and it can starve a long job. Round robin gives each process a fixed time slice in turn, which guarantees every process a turn and suits interactive systems, at the cost of more context switches. Priority scheduling runs the highest priority first, which suits real-time and system tasks, and needs ageing to stop a low-priority process waiting for ever.</p>" +
        "<table><tr><th>Policy</th><th>Rule</th><th>Strength</th><th>Weakness</th></tr>" +
        "<tr><td>First come first served</td><td>arrival order</td><td>simple, no starvation</td><td>a long job blocks those behind it</td></tr>" +
        "<tr><td>Shortest job first</td><td>least work remaining</td><td>lowest average wait</td><td>needs estimates, starves long jobs</td></tr>" +
        "<tr><td>Round robin</td><td>fixed time slice each</td><td>responsive, every process runs</td><td>context switches cost time</td></tr>" +
        "<tr><td>Priority</td><td>highest priority first</td><td>urgent work first</td><td>starvation without ageing</td></tr></table>\n" +
        "\n<h3>Memory management</h3>\n" +
        "<p>The operating system decides which parts of memory each process may use, and it must do so without letting one process read or write another's data. Paging divides physical memory into fixed-size frames and each process's address space into pages of the same size, and a page table maps one to the other. Segmentation divides memory into variable-length logical units such as code, stack and heap, which matches how programs are written but is harder to allocate.</p>" +
        "<p>Virtual memory extends the address space beyond physical memory by keeping pages on secondary storage and loading them when they are needed. A page fault occurs when a page is not in memory, and the operating system must find a free frame, and if none exists choose a page to evict. If the working set of processes does not fit, the machine spends its time swapping pages rather than executing instructions, which is thrashing: the symptom is a disk thrashing constantly in an otherwise idle machine, and the remedy is to reduce the degree of multiprogramming or add memory.</p>\n" +
        "\n<h3>File management</h3>\n" +
        "<p>Files are the operating system's long-term memory, and managing them means creating, naming, storing, retrieving, deleting and protecting them. A directory structure gives files a path and lets the same name exist in different folders. The allocation method decides how a file's blocks are found, whether through a table of block addresses, through a linked list of blocks, or through inodes and indirect blocks, and each choice trades speed of random access against wasted space and the difficulty of growing a file.</p>" +
        "<p>Permissions are part of the same job. Each file carries an owner and a set of rights, and the operating system checks the rights of the requesting user whenever the file is opened, which is why a permission error appears at open rather than partway through a read. Journaling file systems write a record of an intended change before making it, so that an interrupted write can be completed or undone at the next boot instead of leaving the structure inconsistent.</p>\n" +
        "\n<h3>Device management, interrupts and buffering</h3>\n" +
        "<p>Devices are reached through drivers, each of which knows the registers and protocol of one family of hardware, so the kernel can treat a disk, a keyboard and a network card through the same interface. An interrupt is the mechanism by which a device gets the processor's attention: the current process is suspended, its state saved, an interrupt service routine runs, and control returns. Polling asks the device repeatedly instead, which is simpler but wastes processor time.</p>" +
        "<p>Buffering holds data in memory between a fast processor and a slow device, so neither waits for the other. Spooling goes further and queues a job for a device that can serve only one at a time, which is why several documents can be sent to one printer and printed in order. A direct memory access controller can move a block of data between a device and memory without the processor copying each byte, which is what makes large transfers practical.</p>\n" +
        "\n<h3>Security and user management</h3>\n" +
        "<p>Every request to the operating system arrives with an identity attached, and the security purpose is to decide what that identity may do. Accounts, authentication and permissions are the core, and they are enforced at the point of access rather than by the application. Encryption of stored data protects it when the media leaves the machine, auditing records who did what, and patching closes the defects that would otherwise be exploited.</p>" +
        "<p>The same layer enforces isolation between processes, so a fault or a malicious program is contained within its own address space, and sandboxing can restrict a program further by denying it access to files or the network. This is why an operating system is described as a resource manager and a protection mechanism at the same time: the two purposes are the same code.</p>\n" +
        "\n<h3>Types and interfaces</h3>\n" +
        "<p>The interface may be a command line, a graphical desktop, or a touch interface, and the choice affects which tasks are quick rather than what is possible. Batch systems run jobs without interaction, real-time systems guarantee a response within a deadline, distributed systems coordinate machines that do not share memory, embedded systems are built into a device with fixed function and tight resource limits, and mobile systems add power management and sandboxed applications. Naming the type and the reason is usually worth a mark in a question that describes a device.</p>\n" +
        "\n<h3>Worked example: a round-robin trace</h3>\n" +
        "<p>Three processes arrive at time 0 with burst times P1 = 5, P2 = 3 and P3 = 2, and the scheduler uses round robin with a time slice of 3. Trace the execution and find the average waiting time.</p>\n" +
        "<table><tr><th>Slice</th><th>Process</th><th>From</th><th>To</th><th>Remaining after</th></tr>" +
        "<tr><td>1</td><td>P1</td><td>0</td><td>3</td><td>2</td></tr>" +
        "<tr><td>2</td><td>P2</td><td>3</td><td>6</td><td>0, finished</td></tr>" +
        "<tr><td>3</td><td>P3</td><td>6</td><td>8</td><td>0, finished</td></tr>" +
        "<tr><td>4</td><td>P1</td><td>8</td><td>10</td><td>0, finished</td></tr></table>\n" +
        "<p>The completion times are 10, 6 and 8, so the turnaround times are 10, 6 and 8 and their average is 8. The waiting time of each process is its turnaround time minus its burst time, giving 5, 3 and 6, so the average waiting time is 14/3 = 4.67 time units.</p>" +
        "<p>Compare first come first served on the same data: P1 runs from 0 to 5, P2 from 5 to 8 and P3 from 8 to 10, giving waiting times 0, 5 and 8 and an average of 4.33. Round robin is therefore slightly worse on average here, and better on the measure that matters interactively, since no process waits more than 6 units against 8. An answer that claims round robin always reduces the average wait has not done the arithmetic, and stating the comparison explicitly is what turns a trace into an evaluation.</p>\n" +
        "\n<h3>Exam-style questions and answers</h3>\n" +
        "<p>Question 1. State four purposes of an operating system. Answer: managing processes and allocating processor time, managing memory, managing files and secondary storage, and managing input and output devices; security and the user interface are further purposes that may be given instead.</p>" +
        "<p>Question 2. Explain what a context switch is and why it costs time. Answer: the operating system saves the state of the running process, including its registers and program counter, and restores the state of the next one; the work is pure overhead, and the processor caches and translation lookaside buffers may also have to be refilled, so frequent switches reduce useful throughput.</p>" +
        "<p>Question 3. Explain why a system that is thrashing runs slowly even though no process is computing. Answer: the working set of the running processes does not fit in physical memory, so most memory references cause a page fault, and the machine spends its time reading and writing pages on secondary storage instead of executing instructions.</p>" +
        "<p>Question 4. Explain the purpose of spooling. Answer: it queues jobs for a device that can serve only one at a time, storing them on disk so that an application can finish its output and continue while the device works through the queue, which keeps a slow printer from blocking a fast processor.</p>" +
        "<p>Question 5. A device must respond within a fixed deadline. Name the type of operating system and one scheduling policy that suits it. Answer: a real-time operating system, scheduled by priority so that the task with the nearest deadline runs first, with pre-emption so that a higher-priority arrival takes the processor immediately.</p>\n" +
        "\n<h3>Typical mistakes and exam traps</h3>\n" +
        "<ul>" +
        "<li>Describing the operating system as an application. It is system software whose job is to manage the hardware and provide a platform.</li>" +
        "<li>Saying virtual memory makes the machine faster. It extends the address space and avoids running out of memory; it is slower than physical memory, and overuse causes thrashing.</li>" +
        "<li>Confusing paging with segmentation. Pages are fixed size and invisible to the program, segments are variable length and logical.</li>" +
        "<li>Confusing an interrupt with a trap. Both transfer control, but an interrupt comes from a device and a trap from the running program.</li>" +
        "<li>Claiming round robin minimises average waiting time. It improves response time and fairness; the average can be worse than first come first served.</li>" +
        "<li>Forgetting that a time slice that is too short spends the machine on context switches.</li>" +
        "<li>Describing permissions as a property of the application rather than a check made by the operating system on every access.</li>" +
        "<li>Listing policies without saying what the policy is for: throughput, response time, fairness or meeting a deadline.</li>" +
        "</ul>\n" +
        "\n<h3>Revision checklist</h3>\n" +
        "<ul>" +
        "<li>List at least six purposes of an operating system.</li>" +
        "<li>Define a process and explain what a context switch saves.</li>" +
        "<li>Describe four scheduling policies and one weakness of each.</li>" +
        "<li>Explain paging, segmentation and virtual memory separately.</li>" +
        "<li>Define a page fault and thrashing, with the remedy for each.</li>" +
        "<li>Describe the file operations and one allocation method.</li>" +
        "<li>Explain permissions and where they are enforced.</li>" +
        "<li>Explain interrupts, polling, buffering and spooling.</li>" +
        "<li>Explain why a device driver allows the kernel to treat devices alike.</li>" +
        "<li>Name the security purposes: identity, permissions, encryption, auditing, patching.</li>" +
        "<li>Name the operating system types and the device each suits.</li>" +
        "<li>Trace a round-robin schedule and compute average wait.</li>" +
        "<li>Compare two policies on the same data rather than asserting one is better.</li>" +
        "<li>Relate a policy to the goal it serves.</li>" +
        "<li>Give the cost as well as the benefit of every mechanism.</li>" +
        "</ul>",
    },
  ],
};
