// OxfordAQA International GCSE Computer Science 9210 — topic 3.3 Data representation.
// Statements covered: 3.3.1 Number bases, 3.3.2 Converting between number bases,
// 3.3.3 Units of information, 3.3.4 Binary arithmetic, 3.3.5 Character encoding,
// 3.3.6 Representing images, 3.3.7 Representing sound, 3.3.8 Data compression.
//
// Every conversion is worked in full and checked back the other way, because the
// arithmetic is where marks are lost and a check costs one line.
module.exports = {
  topicSlug: "data-representation",
  title: "IGCSE Computer Science (OxfordAQA): Data representation",
  html: `<h2>Data representation</h2>
<p>A computer stores everything as patterns of bits, and this topic is about how those patterns are agreed to mean a number, a letter, a colour or a sound. The eight statements in 3.3 run from number bases and the units of information through binary arithmetic and character encoding to images, sound and compression, and they are examined as calculations rather than as descriptions: convert this, add these two bytes, work out the file size, explain why the file got smaller. The method for every conversion is the same — place values in powers of the base — so the note gives the place-value table once and then reuses it, and every worked answer is checked back the other way, which is the habit that catches a dropped bit.</p>

<h3>1. Number bases</h3>
<p>A number base says how many digits are available and therefore what each position is worth. Denary uses ten digits, binary uses two, and hexadecimal uses sixteen, which is why hexadecimal needs letters for the values ten to fifteen.</p>
<table border="1">
  <tr><th>Base</th><th>Digits</th><th>Place values</th><th>Example</th></tr>
  <tr><td>Denary (base 10)</td><td>0 to 9</td><td>1, 10, 100, 1000</td><td>405</td></tr>
  <tr><td>Binary (base 2)</td><td>0 and 1</td><td>1, 2, 4, 8, 16, 32, 64, 128</td><td>1100101</td></tr>
  <tr><td>Hexadecimal (base 16)</td><td>0 to 9, A to F</td><td>1, 16, 256, 4096</td><td>2F</td></tr>
</table>
<p>Hexadecimal is used because four binary bits map exactly onto one hexadecimal digit, so a byte is always two hexadecimal digits: 1010 1111 is AF. That makes a memory address or a colour code readable without making it any shorter than it needs to be.</p>

<h3>2. Converting between bases</h3>
<p>To convert from binary to denary, add the place values where a 1 appears. To convert from denary to binary, subtract the largest place value that fits repeatedly, or divide by two and read the remainders upwards.</p>
<ul>
  <li>1101 = 8 + 4 + 0 + 1 = 13.</li>
  <li>13 in binary: 13 − 8 = 5; 5 − 4 = 1; 1 − 1 = 0, so 1101.</li>
  <li>Denary 202 in binary: 128 + 64 + 8 + 2, so 11001010.</li>
  <li>Binary to hexadecimal: group the bits in fours from the right, then convert each group. 1100 1011 is CB.</li>
  <li>Hexadecimal to denary: 2F = 2 × 16 + 15 = 47.</li>
  <li>An 8-bit byte holds 256 values, from 0 to 255, because 2⁸ = 256.</li>
</ul>
<p>Where the conversion is into a fixed width, pad on the left: 5 in an 8-bit register is 00000101, not 101, because the width is part of the answer.</p>

<h3>3. Units of information</h3>
<p>Units of information double as they grow, because each extra bit doubles the number of patterns available.</p>
<ul>
  <li>1 bit is one binary digit, 0 or 1.</li>
  <li>1 nibble is 4 bits and 1 byte is 8 bits.</li>
  <li>1 kibibyte (KiB) is 1 024 bytes; 1 mebibyte (MiB) is 1 024 KiB, which is 1 048 576 bytes.</li>
  <li>Storage is often quoted in decimal units by manufacturers, where 1 kB is 1 000 bytes, which is why a drive is smaller than its label suggests.</li>
  <li>A file size is calculated as the number of units multiplied by the bits per unit, then divided by 8 for bytes.</li>
  <li>1024 × 1024 × 1024 bytes is one gibibyte, about 1.07 billion bytes.</li>
</ul>

<h3>4. Binary arithmetic</h3>
<p>Binary addition follows the same column rules as denary, except that 1 + 1 is 10, so a carry of 1 moves to the next column. Subtraction borrows 2 rather than 10.</p>
<ul>
  <li>0101 + 0011: the right column gives 0 with carry 1; the next gives 0 with carry 1; the next gives 1; the top gives 0, so the answer is 1000, which is 8.</li>
  <li>1100 − 0101 = 0111, because borrowing 2 from the eights column leaves 8 − 5 = 3 plus the 4 already there.</li>
  <li>An overflow happens when the result needs more bits than the register holds: 11111111 + 00000001 needs 9 bits, so it stores 00000000 and flags an overflow.</li>
  <li>A left shift by one place multiplies by 2; a right shift divides by 2 and discards the bit that falls off.</li>
  <li>Two's complement represents negative numbers by inverting the bits and adding one, so 11111111 is −1 in an 8-bit register.</li>
</ul>
<p>Check a binary sum in denary: 5 + 3 = 8, and the stored answer 1000 is 8, so the carry chain worked.</p>

<h3>5. Character encoding</h3>
<p>Characters are stored as codes, and a character set is the agreed table that maps a character to a number.</p>
<ul>
  <li>ASCII uses 7 bits for 128 characters, covering the English alphabet, digits and common symbols.</li>
  <li>Extended ASCII uses 8 bits for 256 characters.</li>
  <li>Unicode uses 16 bits or more and covers every writing system, which is why an emoji or an Arabic letter can be stored.</li>
  <li>The character "A" is code 65 in ASCII, so its binary is 01000001.</li>
  <li>A string of n characters takes n bytes in ASCII and 2n bytes in a 16-bit Unicode encoding.</li>
  <li>A font is separate from the code: the code says which character, the font says what it looks like.</li>
  <li>where B is a byte of eight bits and b is a single bit, so the byte count is the bit count divided by 8.</li>
</ul>

<h3>6. Representing images</h3>
<p>An image is a grid of pixels, and each pixel stores a colour code. The number of bits per pixel is the colour depth, and it decides how many colours are available.</p>
<ul>
  <li>A 1-bit image has two colours; 8 bits give 256 colours; 24 bits give about 16.7 million.</li>
  <li>File size in bits is width × height × colour depth, so a 100 × 200 image at 8 bits is 160 000 bits, or 20 000 bytes.</li>
  <li>Resolution is the number of pixels; a higher resolution at the same size shows more detail and takes more storage.</li>
  <li>Metadata is the extra data stored with the image — width, height, colour depth — and it is needed to interpret the pixels.</li>
  <li>Increasing colour depth improves the number of colours but not the sharpness, which is a resolution property.</li>
</ul>

<h3>7. Representing sound</h3>
<p>Sound is a continuous wave, and storing it means sampling the wave at intervals and recording each sample's height as a number.</p>
<ul>
  <li>The sample rate is how many samples are taken per second, measured in hertz.</li>
  <li>The bit depth is how many bits each sample uses, which sets the number of possible volumes.</li>
  <li>File size in bits is sample rate × bit depth × duration × channels.</li>
  <li>One minute of mono audio at 44 100 Hz and 16 bits is 44 100 × 16 × 60 = 42 336 000 bits, about 5.3 MB.</li>
  <li>A higher sample rate and bit depth give a more faithful recording and a larger file; this is the trade-off every audio format makes.</li>
</ul>

<h3>8. Data compression</h3>
<p>Compression reduces file size. Lossless compression reconstructs the original exactly; lossy compression discards data that the eye or ear is unlikely to miss.</p>
<ul>
  <li>Lossless methods include run-length encoding, which replaces a repeated value with the value and a count.</li>
  <li>A dictionary-based method replaces repeated words or patterns with shorter codes and stores the dictionary alongside.</li>
  <li>Lossy methods reduce colour depth, reduce resolution or remove frequencies, and the data is permanently altered.</li>
  <li>Lossy is acceptable for photographs and streaming audio and unacceptable for text, code or medical images.</li>
  <li>Run-length encoding of AAAAABBBCC is 5A3B2C, and it is useless where values rarely repeat.</li>
</ul>

<h3>9. Worked example</h3>
<p>A 24-bit colour image is 800 pixels wide and 600 pixels high. Calculate its file size in bytes and in mebibytes, then state the effect of compressing it to 8 bits per pixel.</p>
<p>The number of pixels is 800 × 600 = 480 000, and each costs 24 bits, so the file is 480 000 × 24 = 11 520 000 bits. Dividing by 8 gives 1 440 000 bytes, and dividing by 1 048 576 gives 1.37 MiB.</p>
<p>At 8 bits per pixel the same image is 480 000 bytes, which is 0.46 MiB, exactly one third of the size. The trade is colour: 256 colours instead of about 16.7 million, so a gradient will show banding. That is lossy, and a compression question that asks whether the original can be recovered is asking you to say so.</p>
<p>Now the binary side. Convert 47 into binary and into hexadecimal, and show the check. 47 = 32 + 8 + 4 + 2 + 1, so 00101111 in eight bits. Grouping in fours gives 0010 1111, which is 2F. Checking back, 2 × 16 + 15 = 47, so the conversion is consistent.</p>

<h3>10. Working with bits directly</h3>
<p>Most of this topic is about what a bit pattern means, but the exam also asks what can be done to the pattern itself, and three operations cover almost every question. A <strong>left shift</strong> by one place multiplies by 2 and a <strong>right shift</strong> divides by 2, because every bit moves to a column worth twice or half as much. A <strong>mask</strong> uses AND to keep some bits and clear the rest. A <strong>parity check</strong> counts the 1s in a byte and stores one extra bit so that the total is even or odd.</p>
<ul>
  <li>0011 0100 shifted left once is 0110 1000, which is 52 becoming 104.</li>
  <li>A left shift can overflow: 1100 0000 shifted left once loses its leading 1 and stores 1000 0000.</li>
  <li>AND with 0000 1111 keeps the low four bits of a byte and clears the high four, which is how one value can be split into two.</li>
  <li>OR with a single bit sets that bit, which is how a flag is switched on without disturbing the others.</li>
  <li>XOR with a mask reverses the bits it covers, so applying the same mask twice restores the original.</li>
  <li>A parity bit detects an odd number of flipped bits, not which bit changed, which is why it detects but cannot correct.</li>
  <li>A checksum adds the byte values and stores the total, so a corrupted transmission is likely to produce a different total.</li>
</ul>
<p>The width of the store decides what can be represented, and that is where the arithmetic meets the design. An 8-bit unsigned register holds 0 to 255; the same 8 bits interpreted as two's complement hold −128 to 127. Widening from 8 to 16 bits does not change the value, only the range, which is why a program that counts past 255 in a byte wraps to zero instead of raising an error. Audio and image formats choose their bit depth for exactly this reason: 16 bits per sample gives 65 536 possible levels, and 8 bits gives 256, so the quieter passages of a recording are where the difference is heard.</p>

<h3>11. Typical mistakes</h3>
<ul>
  <li>Dropping leading zeros, so 5 is written as 101 in an 8-bit register.</li>
  <li>Confusing kB with KiB, or bytes with bits, which is a factor of 8 or 1.024.</li>
  <li>Calculating image size from resolution alone and forgetting the colour depth.</li>
  <li>Forgetting the channels in a sound calculation, so stereo is reported as mono.</li>
  <li>Describing a lossy format as "compressed without losing quality".</li>
  <li>Adding hex digits as if they were denary, so A + 5 is written as 15.</li>
  <li>Assuming a left shift by one multiplies by 10 rather than by 2.</li>
</ul>

<h3>12. Exam-style questions</h3>
<ol>
  <li>Convert 10110100 to denary. (180.)</li>
  <li>Convert 156 to hexadecimal. (9C.)</li>
  <li>Add 0110 and 1011 in binary. (10001.)</li>
  <li>State the file size in bytes of a 64 × 64 image with a colour depth of 16 bits. (8 192 bytes.)</li>
  <li>Explain why Unicode is needed as well as ASCII. (ASCII has only 128 characters, so it cannot represent other writing systems.)</li>
  <li>State one difference between lossless and lossy compression. (Lossless reconstructs the original exactly; lossy permanently discards data.)</li>
</ol>

<h3>13. Revision checklist</h3>
<ul>
  <li>Convert between denary, binary and hexadecimal in both directions.</li>
  <li>Use the units of information and convert between bits, bytes and binary prefixes.</li>
  <li>Add and subtract binary numbers and explain overflow and shifts.</li>
  <li>Explain character encoding, including ASCII and Unicode.</li>
  <li>Calculate image and sound file sizes from resolution, colour depth, sample rate and duration.</li>
  <li>Explain lossless and lossy compression with a use for each.</li>
</ul>`,
};
