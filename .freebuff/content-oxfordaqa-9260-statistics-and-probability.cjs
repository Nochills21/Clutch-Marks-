// OxfordAQA International GCSE Mathematics 9260 — topic 3.4 Statistics and probability.
// Statements covered: 3.4.1 Presentation and analysis, 3.4.2 Interpretation,
// 3.4.3 Probability.
//
// The two halves of this topic are examined together: a table is presented so
// that it can be read, and a chart is interpreted so that a claim can be tested.
// The worked example therefore takes one data set from raw table to conclusion.
module.exports = {
  topicSlug: "statistics-and-probability",
  title: "IGCSE Mathematics (OxfordAQA): Statistics and probability",
  html: `<h2>Statistics and probability</h2>
<p>Statistics and probability is the smallest of the four topics on the OxfordAQA 9260 papers — 15 to 20 per cent of the Core tier and 10 to 15 per cent of the Extension tier — but it carries a disproportionate share of the "explain" marks, because a chart can be read correctly and still be described badly. The Core tier asks for averages from a list or a table, simple charts and basic probability; the Extension tier adds cumulative frequency, box plots, histograms with unequal class widths, scatter graphs with a line of best fit, and tree diagrams and Venn diagrams for combined events. This note covers all three statements in 3.4 — the presentation and analysis of data, the interpretation of charts, and probability — and keeps the arithmetic short, because the marks here are earned by choosing the right average, reading the right axis and stating the probability with its denominator.</p>

<h3>1. Collecting and classifying data</h3>
<p>Data is either qualitative (a category, such as eye colour) or quantitative (a number). Quantitative data is discrete when it can only take particular values, such as the number of siblings, and continuous when it can take any value in a range, such as a height. The distinction decides how the data is grouped.</p>
<ul>
  <li>A population is everything being studied; a sample is the part actually measured.</li>
  <li>A random sample gives every member of the population an equal chance of selection, which is what makes a conclusion generalisable.</li>
  <li>A biased sample over-represents one group — surveying a gym about exercise, for instance — and no amount of arithmetic repairs it.</li>
  <li>Primary data is collected by the person using it; secondary data comes from someone else and must be checked for relevance.</li>
  <li>Class intervals must not overlap and should cover every value, or a tally will lose data at the boundary.</li>
</ul>

<h3>2. Tables, tallies and frequency</h3>
<p>A frequency table counts how many times each value or class occurs. The total of the frequency column is the number of observations, and every average in this note is computed from that column rather than from the raw list.</p>
<table border="1">
  <tr><th>Number of books read</th><th>Frequency</th><th>Midpoint</th><th>Frequency × midpoint</th></tr>
  <tr><td>0</td><td>4</td><td>0</td><td>0</td></tr>
  <tr><td>1</td><td>7</td><td>1</td><td>7</td></tr>
  <tr><td>2</td><td>6</td><td>2</td><td>12</td></tr>
  <tr><td>3</td><td>3</td><td>3</td><td>9</td></tr>
</table>
<p>Here the total frequency is 20 and the total of frequency × midpoint is 28, so the mean is 28 ÷ 20 = 1.4 books. A grouped table uses the midpoint of each class in the same way, which is why a mean calculated from grouped data is an estimate: the midpoint stands for every value in the class.</p>

<h3>3. The three averages and the range</h3>
<p>The mean uses every value, the median is the middle value, and the mode is the most frequent. Each answers a different question, and a question that asks which is most suitable is asking about the shape of the data.</p>
<ul>
  <li>Mean = total of all values ÷ number of values.</li>
  <li>Median = the middle value when the data is ordered; with an even number of values, average the two middle ones.</li>
  <li>Mode = the value that occurs most often; a data set can have no mode or several.</li>
  <li>Range = largest value − smallest value, a measure of spread rather than of centre.</li>
  <li>The mean is affected by an outlier and the median is not, so house prices and incomes are usually reported with a median.</li>
  <li>For the data 3, 5, 5, 7, 10 the mean is 6, the median is 5, the mode is 5 and the range is 7.</li>
</ul>

<h3>4. Cumulative frequency and box plots</h3>
<p>Cumulative frequency adds the frequencies up as you go down the table, so each entry counts everything up to that class. Plotting it against the upper class boundary gives a curve from which the median and the quartiles are read.</p>
<ul>
  <li>The median is the value at half the total frequency; the lower quartile is at one quarter and the upper quartile at three quarters.</li>
  <li>The interquartile range is the upper quartile minus the lower quartile and measures the spread of the middle half of the data.</li>
  <li>A box plot shows the smallest value, the lower quartile, the median, the upper quartile and the largest value, with the box spanning the interquartile range.</li>
  <li>Comparing two box plots means comparing both a measure of centre and a measure of spread, and saying which is higher and which is more consistent.</li>
  <li>An outlier is usually taken as a value more than 1.5 interquartile ranges below the lower quartile or above the upper quartile.</li>
</ul>

<h3>5. Charts and what each one is for</h3>
<p>The choice of chart follows the type of data: a bar chart for categories or discrete values, a histogram for continuous grouped data, a pie chart for proportions of a whole, and a scatter graph for the relationship between two variables.</p>
<ul>
  <li>In a bar chart the bars have equal width and gaps, and the height is the frequency.</li>
  <li>In a histogram the bars touch, and it is the area rather than the height that represents the frequency when class widths differ.</li>
  <li>Frequency density = frequency ÷ class width, which is the quantity plotted on the vertical axis of a histogram.</li>
  <li>A pie chart converts each frequency into an angle by multiplying by 360° ÷ total.</li>
  <li>A line graph is for data that changes over time, and the line implies continuity between the readings.</li>
</ul>

<h3>6. Scatter graphs and correlation</h3>
<p>A scatter graph plots one variable against another to show whether they are related. Positive correlation means both rise together, negative correlation means one falls as the other rises, and no correlation means the points are scattered without a pattern.</p>
<ul>
  <li>A line of best fit is drawn through the middle of the points, with as many above as below, and it is used to estimate a value.</li>
  <li>Interpolation estimates within the range of the data and is reliable; extrapolation goes outside it and may not be.</li>
  <li>Correlation is not causation: ice-cream sales and drowning deaths are correlated because both rise in hot weather.</li>
  <li>A single point far from the pattern is an outlier and should be commented on, not deleted.</li>
</ul>

<h3>7. Interpreting charts critically</h3>
<p>A chart can be accurate and still misleading, and the specification asks for that judgement explicitly. The three usual devices are a truncated axis, an inconsistent scale and a pictogram whose symbol changes size.</p>
<ul>
  <li>A vertical axis that starts at 90 instead of 0 exaggerates a small change into a dramatic one.</li>
  <li>A missing label or an unstated sample size makes a percentage impossible to judge.</li>
  <li>A 3-D pie chart distorts the slices, because the perspective changes their apparent area.</li>
  <li>Quoting "twice as many" without the counts hides whether the numbers were 2 and 1 or 2 000 and 1 000.</li>
  <li>The correct response is to state the specific defect and what would be needed to fix it.</li>
</ul>

<h3>8. Probability: the basics</h3>
<p>Probability measures how likely an event is, on a scale from 0 (impossible) to 1 (certain). The probabilities of all the exhaustive outcomes add to 1, which is the fact used to find the probability of "not A".</p>
<p>P(event) = number of favourable outcomes ÷ total number of equally likely outcomes</p>
<p>where n is the total number of equally likely outcomes and the favourable outcomes are counted once each, which is why a fair dice or a fair coin is stated in the question.</p>
<ul>
  <li>A fair six-sided dice gives P(4) = 1/6 and P(not 4) = 5/6.</li>
  <li>Relative frequency is the experimental estimate: the number of times the event happened divided by the number of trials.</li>
  <li>More trials make relative frequency a better estimate of the true probability, which is the point of a "repeat the experiment" question.</li>
  <li>P(A or B) = P(A) + P(B) for mutually exclusive events, and P(A and B) = P(A) × P(B) for independent events.</li>
  <li>For events that are not mutually exclusive, subtract the overlap: P(A or B) = P(A) + P(B) − P(A and B).</li>
</ul>

<h3>9. Tree diagrams and Venn diagrams</h3>
<p>A tree diagram shows successive events, with the probability on each branch and the outcome at the end. A Venn diagram shows sets and their overlap, which is the clearest way to handle "or" questions.</p>
<ul>
  <li>Multiply along a branch to find the probability of that combination, and add the branches that satisfy the question.</li>
  <li>Two draws without replacement change the second set of probabilities, because the first item is gone.</li>
  <li>In a Venn diagram, the region inside both circles is "A and B", and the region outside is "neither".</li>
  <li>P(A given B) is the probability of A within the B circle only, which is the conditional probability the Extension tier asks for.</li>
  <li>A two-way table answers the same questions as a Venn diagram and is often quicker when the data is already counted.</li>
</ul>

<h3>10. Worked example</h3>
<p>A bag contains 5 red and 3 blue counters. Two counters are taken without replacement. Find the probability that they are the same colour.</p>
<p>The first draw is red with probability 5/8 and blue with probability 3/8. After a red counter is removed there are 4 red and 3 blue left, so the second draw is red with probability 4/7; after a blue counter is removed there are 5 red and 2 blue, so the second draw is blue with probability 2/7.</p>
<p>Both red: 5/8 × 4/7 = 20/56. Both blue: 3/8 × 2/7 = 6/56. The events are mutually exclusive, so add them: 26/56 = 13/28.</p>
<p>Now the same data as a mean. If the number of counters drawn in 20 trials was 0 in 4 trials, 1 in 7, 2 in 6 and 3 in 3, the mean number drawn is (0×4 + 1×7 + 2×6 + 3×3) ÷ 20 = 28 ÷ 20 = 1.4, and the median is the average of the 10th and 11th values when the 20 results are put in order, which is 1.</p>

<h3>11. Typical mistakes</h3>
<ul>
  <li>Using the mean for data with an outlier when the median is the appropriate average.</li>
  <li>Plotting frequency rather than frequency density on a histogram with unequal class widths.</li>
  <li>Forgetting that the second probability changes when a counter is not replaced.</li>
  <li>Adding probabilities for events that are not mutually exclusive without subtracting the overlap.</li>
  <li>Reading a cumulative frequency curve at the class boundary instead of the cumulative value.</li>
  <li>Describing correlation as proof of cause.</li>
  <li>Leaving a probability as a decimal when the question asks for a fraction in its simplest form.</li>
</ul>

<h3>12. Exam-style questions</h3>
<ol>
  <li>Find the mean, median and mode of 4, 7, 7, 9, 13. (Mean 8, median 7, mode 7.)</li>
  <li>A pie chart represents 240 students. How many does a sector of 45° represent? (30.)</li>
  <li>A histogram has a class of width 5 with frequency 20. What is its frequency density? (4.)</li>
  <li>Two fair coins are tossed. Find the probability of exactly one head. (1/2.)</li>
  <li>A scatter graph shows a strong negative correlation between age and hours of sleep. Describe the relationship and one reason it is not a causal claim. (As age increases, sleep tends to decrease; other factors such as work patterns also change with age.)</li>
  <li>A box plot has a lower quartile of 12, a median of 18 and an upper quartile of 25. State the interquartile range. (13.)</li>
</ol>

<h3>13. Revision checklist</h3>
<ul>
  <li>Classify data and identify a biased sample.</li>
  <li>Read and complete a frequency table, including grouped data.</li>
  <li>Calculate the mean, median, mode and range from a list or a table.</li>
  <li>Draw and read a cumulative frequency curve and a box plot, and compare two distributions.</li>
  <li>Draw a bar chart, histogram, pie chart and scatter graph, and choose the right one.</li>
  <li>Calculate and use probability, including tree diagrams and Venn diagrams.</li>
  <li>Describe how a chart can mislead and how to correct it.</li>
</ul>`,
};
