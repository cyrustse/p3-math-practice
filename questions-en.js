// Complete HK EMI English translation for all 150 Primary 3 Mathematics questions (q1–q150)
import { QUESTIONS, STRAND_META } from './questions.js';
import { drawBeaker, drawCompassMap, drawBarChart } from './svg-helpers.js';
import { getLang } from './i18n.js';

export const STRAND_META_EN = {
  number: {
    id: 'number',
    label: 'Number',
    color: '#2563eb',
    bg: '#eff6ff',
    icon: '🔢',
    notes: [
      '5-Digit Numbers: Place values from left to right are ten-thousands, thousands, hundreds, tens, and units. Never place 0 in the ten-thousands place when forming the smallest 5-digit number!',
      'Multiplication & Division: Align place values carefully in column form; in division, the remainder must always be smaller than the divisor.',
      'Mixed Operations: Multiply and divide before adding and subtracting; always calculate inside brackets ( ) first!',
      'Fractions: The denominator shows the total number of equal parts; the numerator shows how many parts are taken. For like fractions, keep the denominator unchanged and add or subtract the numerators.'
    ]
  },
  measures: {
    id: 'measures',
    label: 'Measures',
    color: '#059669',
    bg: '#ecfdf5',
    icon: '📏',
    notes: [
      'Length: 1 km = 1000 m; 1 m = 100 cm; 1 cm = 10 mm.',
      'Time: 1 min = 60 s. 24-hour clock: add 12 to the hour for afternoon/evening times (e.g. 3:25 p.m. = 15:25).',
      'Capacity & Weight: 1 L = 1000 mL; 1 kg = 1000 g.',
      'Money: When finding change, regroup HK$1 into 100 cents (or 10 ten-cent units) before subtracting.'
    ]
  },
  shape: {
    id: 'shape',
    label: 'Shape & Space',
    color: '#7c3aed',
    bg: '#f5f3ff',
    icon: '📐',
    notes: [
      'Angles: Right angle = 90°; acute angle < 90°; obtuse angle > 90° (and < 180°).',
      'Quadrilaterals: A trapezium has only 1 pair of parallel opposite sides; a parallelogram has 2 pairs. A square is a special rectangle, and both are types of parallelogram!',
      'Triangles: An isosceles triangle has 2 equal sides; an equilateral triangle has 3 equal sides; a triangle can have at most 1 right angle.',
      'Directions: North is usually at the top of a map. Going clockwise: North → East → South → West.'
    ]
  },
  data: {
    id: 'data',
    label: 'Data Handling',
    color: '#d97706',
    bg: '#fffbeb',
    icon: '📊',
    notes: [
      'Bar Charts: Always check the vertical axis scale first (e.g. 1 division = 2 pupils, so half a division = 1 pupil).',
      'Word Problem Tip: Use addition for "altogether / total", and subtraction for "difference / how many more / how many fewer".'
    ]
  }
};

const STRAND_LABEL_EN = {
  number: 'Number',
  measures: 'Measures',
  shape: 'Shape & Space',
  data: 'Data Handling'
};

const TOPIC_EN_MAP = {
  '五位數': '5-Digit Numbers',
  '乘法（一）': 'Multiplication (I)',
  '除法（一）': 'Division (I)',
  '四則運算（一）': 'Mixed Operations (I)',
  '分數（一）': 'Fractions (I)',
  '長度和距離（四）': 'Length & Distance (IV)',
  '時間（三）': 'Time (III)',
  '時間（四）': 'Time (IV)',
  '容量': 'Capacity',
  '重量': 'Weight',
  '貨幣（二）': 'Hong Kong Money (II)',
  '角': 'Angles',
  '四邊形（二）': 'Quadrilaterals (II)',
  '三角形': 'Triangles',
  '方向和位置（二）': 'Directions & Position (II)',
  '棒形圖（一）': 'Bar Charts (I)'
};

export const QUESTIONS_EN = {
  // ================= Number (Comprehensive q1–q9) =================
  q1: {
    prompt: 'In the 5-digit number "48 052", what is the value of the digit "8"?',
    options: ['80', '800', '8000', '80 000'],
    answer: '8000',
    steps: [
      'Count place values from right to left: 2 (units), 5 (tens), 0 (hundreds), 8 (thousands), 4 (ten-thousands).',
      'Since "8" is in the thousands place, it stands for 8 thousands, which is 8000.'
    ]
  },
  q2: {
    prompt: 'Use the number cards 2, 0, 8, 5, 1 to form the SMALLEST 5-digit number. What is this number?',
    unit: '',
    steps: [
      'To form the smallest 5-digit number, place the smallest non-zero digit "1" in the ten-thousands place (0 cannot be first).',
      'Arrange the remaining digits in ascending order: 0, 2, 5, 8.',
      'So the smallest 5-digit number is 10258.'
    ]
  },
  q3: {
    prompt: 'Calculate: 64 × 7 = ?',
    unit: '',
    steps: [
      'Multiply the units: 4 × 7 = 28 (write 8, carry 2 to the tens).',
      'Multiply the tens: 6 × 7 = 42, plus carry 2 equals 44.',
      'The answer is 448.'
    ]
  },
  q4: {
    prompt: 'Calculate: 308 × 6 = ?',
    unit: '',
    steps: [
      'Units: 8 × 6 = 48 (write 8, carry 4).',
      'Tens: 0 × 6 = 0, plus carry 4 equals 4 (write 4).',
      'Hundreds: 3 × 6 = 18 (write 18).',
      'The answer is 1848.'
    ]
  },
  q5: {
    prompt: 'Calculate: 259 ÷ 4 = ?',
    steps: [
      '2 cannot be divided by 4, so take 25: 4 × 6 = 24, write 6 in the tens place with remainder 1.',
      'Bring down 9 to make 19: 4 × 4 = 16, write 4 in the units place.',
      '19 − 16 = 3, so the quotient is 64 and the remainder is 3.'
    ]
  },
  q6: {
    prompt: 'Calculate: 120 − 18 × 4 = ?',
    unit: '',
    steps: [
      'Follow the order of operations (multiply before subtracting): 18 × 4 = 72.',
      'Then subtract: 120 − 72 = 48.'
    ]
  },
  q7: {
    prompt: 'There are 6 egg tarts in a box. Mum bought 4 boxes and ate 5 egg tarts. How many egg tarts are left?',
    unit: 'egg tarts',
    steps: [
      'Find the total number of egg tarts bought: 6 × 4 = 24.',
      'Subtract the 5 egg tarts eaten: 24 − 5 = 19.'
    ]
  },
  q8: {
    prompt: 'Look at the diagram below. What fraction of the whole circle is shaded blue?',
    steps: [
      'Count the total equal parts in the circle: 8 parts, so the denominator is 8.',
      'Count the shaded blue parts: 3 parts, so the numerator is 3.',
      'The answer is 3/8.'
    ]
  },
  q9: {
    prompt: 'A pizza is cut into 8 equal slices. Sister ate 2/8 of the pizza and Brother ate 3/8. What fraction of the pizza did they eat altogether?',
    steps: [
      'Add the two fractions: 2/8 + 3/8.',
      'Keep the denominator 8 unchanged and add the numerators: 2 + 3 = 5.',
      'Altogether they ate 5/8 of the pizza.'
    ]
  },

  // ================= Measures (Comprehensive q10–q16) =================
  q10: {
    prompt: 'Convert: 3 km 45 m = ______ m',
    unit: 'm',
    steps: [
      'Remember: 1 km = 1000 m.',
      '3 km = 3000 m.',
      '3000 m + 45 m = 3045 m (do not miss the zero in the hundreds place!).'
    ]
  },
  q11: {
    prompt: 'Look at the diagram below. What is the length of the pencil in millimetres (mm)?',
    unit: 'mm',
    steps: [
      'The left end aligns with 0 cm, and the tip reaches 5 small divisions past 6 cm (6 cm 5 mm).',
      'Since 1 cm = 10 mm, 6 cm = 60 mm.',
      '60 mm + 5 mm = 65 mm.'
    ]
  },
  q12: {
    prompt: 'How is "3:25 p.m." written in the 24-hour clock?',
    options: ['03:25', '13:25', '15:25', '17:25'],
    answer: '15:25',
    steps: [
      'To convert an afternoon (p.m.) time to the 24-hour clock, add 12 to the hour.',
      '3 + 12 = 15, and the minutes (25) stay the same, giving 15:25.'
    ]
  },
  q13: {
    prompt: 'The clock shows the current time is 9:15 a.m. The library opens at 10:00 a.m. How many more minutes must Ming wait?',
    unit: 'min',
    steps: [
      'There are 60 minutes in 1 hour.',
      'From 9:15 a.m. to 10:00 a.m., the waiting time is 60 − 15 = 45 minutes.'
    ]
  },
  q14: {
    svg: () => drawBeaker(1000, 650, 100, 'en'),
    prompt: 'There is 650 mL of water in the beaker. How many more millilitres of water are needed to make exactly 1 L?',
    unit: 'mL',
    steps: [
      '1 L = 1000 mL.',
      '1000 − 650 = 350 mL.'
    ]
  },
  q15: {
    prompt: 'A watermelon weighs 2 kg 350 g and a honeydew melon weighs 1800 g. What is the difference in weight between the two melons in grams?',
    unit: 'g',
    steps: [
      'Convert the watermelon’s weight to grams: 2 kg 350 g = 2000 + 350 = 2350 g.',
      'Subtract to find the difference: 2350 − 1800 = 550 g.'
    ]
  },
  q16: {
    prompt: 'A storybook costs HK$38.50. May pays with a HK$50 note. How much change should she receive?',
    options: ['HK$11.50', 'HK$12.50', 'HK$18.50', 'HK$21.50'],
    answer: 'HK$11.50',
    steps: [
      'Rewrite HK$50 as 49 dollars and 100 cents.',
      'Subtract the cents: 100¢ − 50¢ = 50¢.',
      'Subtract the dollars: 49 − 38 = 11 dollars.',
      'So the change is HK$11.50.'
    ]
  },

  // ================= Shape & Space (Comprehensive q17–q22) =================
  q17: {
    prompt: 'Look at the angle shown below. What type of angle is it?',
    options: ['Acute angle', 'Right angle', 'Obtuse angle', 'Straight angle'],
    answer: 'Obtuse angle',
    steps: [
      'Compare with a right angle (90°): this angle opens wider than 90° but is smaller than a straight line (180°).',
      'An angle larger than a right angle is called an obtuse angle.'
    ]
  },
  q18: {
    prompt: 'The quadrilateral below has only one pair of parallel opposite sides. What is it called?',
    options: ['Rectangle', 'Square', 'Parallelogram', 'Trapezium'],
    answer: 'Trapezium',
    steps: [
      'A quadrilateral with only one pair of parallel opposite sides is called a trapezium.',
      'Parallelograms, rectangles, and squares all have two pairs of parallel opposite sides.'
    ]
  },
  q19: {
    prompt: 'Which of the following statements about quadrilaterals is CORRECT?',
    options: [
      'A square is a type of rectangle',
      'A trapezium is a type of parallelogram',
      'All quadrilaterals have four right angles',
      'All four sides of a rectangle must be equal'
    ],
    answer: 'A square is a type of rectangle',
    steps: [
      'A rectangle requires two pairs of parallel opposite sides and four right angles.',
      'A square meets all requirements of a rectangle (plus having 4 equal sides), so a square is a type of rectangle!'
    ]
  },
  q20: {
    prompt: 'The triangle below has two sides of equal length. What type of triangle is it?',
    options: ['Equilateral triangle', 'Isosceles triangle', 'Right-angled triangle', 'Scalene triangle'],
    answer: 'Isosceles triangle',
    steps: [
      'A triangle with two equal sides is called an isosceles triangle.',
      'Only when all three sides are equal is it called an equilateral triangle.'
    ]
  },
  q21: {
    prompt: 'At most how many right angles can a triangle have?',
    options: ['0', '1', '2', '3'],
    answer: '1',
    steps: [
      'If a triangle had two right angles, two of its sides would be parallel and could never meet to close the triangle!',
      'Therefore, a triangle can have at most 1 right angle.'
    ]
  },
  q22: {
    svg: () => drawCompassMap('en'),
    prompt: 'Look at the map below. In which direction is the Park from the School?',
    options: ['East', 'South', 'West', 'North'],
    answer: 'West',
    steps: [
      'Check the compass rose: North is up, South is down, East is right, and West is left.',
      'The Park is to the left of the School, which is West.'
    ]
  },

  // ================= Data Handling (Comprehensive q23–q25) =================
  q23: {
    svg: () => drawBarChart('en'),
    prompt: 'According to the bar chart "Favourite Fruits of Class 3A", how many pupils like "Strawberry"?',
    unit: 'pupils',
    steps: [
      'Find "Strawberry" on the horizontal axis and read the top of its bar against the vertical axis.',
      'It lines up exactly with 12, so 12 pupils like Strawberry.'
    ]
  },
  q24: {
    svg: () => drawBarChart('en'),
    prompt: 'From the same bar chart, how many more pupils like the most popular fruit than the least popular fruit?',
    unit: 'pupils',
    steps: [
      'The most popular fruit is Apple (14 pupils).',
      'The least popular fruit is Grape (4 pupils).',
      'Difference: 14 − 4 = 10 pupils.'
    ]
  },
  q25: {
    svg: () => drawBarChart('en'),
    prompt: 'From the same bar chart, how many Class 3A pupils took part in the survey altogether?',
    unit: 'pupils',
    steps: [
      'Add the pupils for each fruit: Strawberry 12 + Orange 8 + Apple 14 + Banana 6 + Grape 4.',
      '12 + 8 = 20; 20 + 14 = 34; 34 + 6 = 40; 40 + 4 = 44 pupils.'
    ]
  },

  // ================= Extra Topic Practice Questions (q26–q150) =================
  q26: {
    prompt: '135 sweets are shared equally among 6 children. How many sweets does each child get, and how many are left over?',
    steps: [
      'Write the division: 135 ÷ 6.',
      'Tens: 13 ÷ 6 = 2 remainder 1.',
      'Units: 15 ÷ 6 = 2 remainder 3.',
      'Each child gets 22 sweets, with 3 sweets left over.'
    ]
  },
  q27: {
    prompt: 'Calculate: (45 + 27) × 3 = ?',
    unit: '',
    steps: [
      'Calculate inside the brackets first: 45 + 27 = 72.',
      'Then multiply by 3: 72 × 3 = 216.'
    ]
  },
  q28: {
    prompt: '4/9 of a ribbon is used. What fraction of the whole ribbon is left?',
    steps: [
      'The whole ribbon is 1, which equals 9/9.',
      'Subtract the part used: 9/9 − 4/9 = 5/9.'
    ]
  },
  q29: {
    prompt: 'Chi Ming ran one lap in 2 minutes 15 seconds. How many seconds is that?',
    unit: 's',
    steps: [
      '1 minute = 60 seconds, so 2 minutes = 2 × 60 = 120 seconds.',
      '120 + 15 = 135 seconds.'
    ]
  },
  q30: {
    prompt: 'Dad bought a 2 L bottle of juice. After pouring out 450 mL, how many millilitres of juice are left?',
    unit: 'mL',
    steps: [
      'Convert 2 L to millilitres: 2 L = 2000 mL.',
      '2000 − 450 = 1550 mL.'
    ]
  },
  q31: {
    prompt: 'The quadrilateral below has two pairs of parallel and equal opposite sides, and none of its angles are right angles. What shape is it?',
    options: ['Trapezium', 'Parallelogram', 'Square', 'Rectangle'],
    answer: 'Parallelogram',
    steps: [
      'A quadrilateral with two pairs of parallel opposite sides is a parallelogram.',
      'Because its angles are not right angles, it is neither a rectangle nor a square.'
    ]
  },
  q32: {
    svg: () => drawCompassMap('en'),
    prompt: 'Look at the direction map. If you walk North from the School, where will you arrive?',
    options: ['Park', 'Library', 'MTR', 'Supermarket'],
    answer: 'Library',
    steps: [
      'North is towards the top of the map.',
      'Directly above the School is the Library.'
    ]
  },
  q33: {
    svg: () => drawBarChart('en'),
    prompt: 'From the bar chart "Favourite Fruits of Class 3A", how many pupils like "Strawberry" and "Orange" altogether?',
    unit: 'pupils',
    steps: [
      '12 pupils like Strawberry and 8 pupils like Orange.',
      '12 + 8 = 20 pupils.'
    ]
  },
  q34: {
    prompt: 'Which of the following numbers is GREATER than "50 480"?',
    options: ['50 408', '49 999', '50 501', '50 099'],
    answer: '50 501',
    steps: [
      'Compare ten-thousands and thousands first: 49 999 has 4 in ten-thousands, so it is smaller.',
      'The remaining three start with 50. Comparing the hundreds digit: 50 501 has 5 > 4, so 50 501 > 50 480.'
    ]
  },
  q35: {
    prompt: 'Use the number cards 4, 9, 0, 2, 6 to form the LARGEST 5-digit even number. What is this number?',
    unit: '',
    steps: [
      'Arrange the digits from largest to smallest: 9, 6, 4, 2, 0.',
      'The units digit is 0, which is already even, so the answer is 96420.'
    ]
  },
  q36: {
    prompt: 'Each bookshelf holds 125 books. The library has 4 such bookshelves. How many books can they hold altogether?',
    unit: 'books',
    steps: [
      'Multiply: 125 × 4.',
      'Units: 5 × 4 = 20 (write 0, carry 2); Tens: 2 × 4 + 2 = 10 (write 0, carry 1); Hundreds: 1 × 4 + 1 = 5.',
      'They can hold 500 books altogether.'
    ]
  },
  q37: {
    prompt: 'Calculate: 407 ÷ 5 = ?',
    steps: [
      '4 cannot be divided by 5, so take 40: 5 × 8 = 40 (write 8 in the tens place).',
      'Divide 7 by 5: 5 × 1 = 5 (write 1 in the units place), remainder 7 − 5 = 2.',
      'So the quotient is 81 and the remainder is 2.'
    ]
  },
  q38: {
    prompt: 'Calculate: 28 + 16 × 5 = ?',
    unit: '',
    steps: [
      'Multiply before adding: 16 × 5 = 80.',
      'Then add: 28 + 80 = 108.'
    ]
  },
  q39: {
    prompt: 'A box has 10 chocolates. Sister ate 3 and Brother ate 4. What fraction of the box of chocolates did they eat altogether?',
    steps: [
      'Sister ate 3/10 of the box and Brother ate 4/10 of the box.',
      'Add the like fractions: 3/10 + 4/10 = 7/10.'
    ]
  },
  q40: {
    prompt: 'Convert: 4 cm 8 mm = ______ mm',
    unit: 'mm',
    steps: [
      '1 cm = 10 mm, so 4 cm = 40 mm.',
      '40 mm + 8 mm = 48 mm.'
    ]
  },
  q41: {
    prompt: 'How is "20:10" (24-hour clock) expressed in the 12-hour clock?',
    options: ['8:10 a.m.', '2:10 p.m.', '8:10 p.m.', '10:10 p.m.'],
    answer: '8:10 p.m.',
    steps: [
      '20 is greater than 12, so it is a p.m. (evening) time.',
      '20 − 12 = 8, so it is 8:10 p.m.'
    ]
  },
  q42: {
    prompt: 'A film starts at 2:30 p.m. and lasts 1 hour 25 minutes. When does the film end?',
    options: ['3:45 p.m.', '3:55 p.m.', '4:05 p.m.', '4:55 p.m.'],
    answer: '3:55 p.m.',
    steps: [
      'Add the hours: 2 + 1 = 3.',
      'Add the minutes: 30 + 25 = 55.',
      'So the film ends at 3:55 p.m.'
    ]
  },
  q43: {
    prompt: 'A bag of rice weighs 5 kg. Mum uses 1200 g for cooking. How many grams of rice are left?',
    unit: 'g',
    steps: [
      'Convert 5 kg to grams: 5 kg = 5000 g.',
      '5000 − 1200 = 3800 g.'
    ]
  },
  q44: {
    prompt: '2 ballpoint pens cost HK$15. How much do 6 identical ballpoint pens cost?',
    unit: 'HK$',
    steps: [
      '6 pens is 3 times as many as 2 pens (6 ÷ 2 = 3).',
      'So the cost is 3 times HK$15: 15 × 3 = HK$45.'
    ]
  },
  q45: {
    prompt: 'How many right angles does a square have?',
    options: ['1', '2', '3', '4'],
    answer: '4',
    steps: [
      'All four interior angles of a square are 90° right angles, so it has 4 right angles.'
    ]
  },
  q46: {
    prompt: 'Which of the following quadrilaterals has ONLY ONE pair of parallel opposite sides?',
    options: ['Rectangle', 'Square', 'Parallelogram', 'Trapezium'],
    answer: 'Trapezium',
    steps: [
      'A trapezium has only one pair of parallel opposite sides; rectangles, squares, and parallelograms all have two pairs.'
    ]
  },
  q47: {
    prompt: 'A triangle has sides of lengths 5 cm, 5 cm, and 5 cm. What type of triangle is it?',
    options: ['Equilateral triangle', 'Right-angled triangle', 'Scalene triangle', 'Obtuse-angled triangle'],
    answer: 'Equilateral triangle',
    steps: [
      'A triangle whose three sides are all equal in length (5 cm each) is an equilateral triangle.'
    ]
  },
  q48: {
    prompt: 'Ming is facing East. He turns right by one right angle (90°). Which direction is he facing now?',
    options: ['North', 'South', 'West', 'East'],
    answer: 'South',
    steps: [
      'Turning right (clockwise) follows the order: North → East → South → West.',
      'Turning one right angle right from East faces South.'
    ]
  },
  q49: {
    svg: () => drawBarChart('en'),
    prompt: 'From the bar chart "Favourite Fruits of Class 3A", how many more pupils like "Apple" than "Orange"?',
    unit: 'pupils',
    steps: [
      '14 pupils like Apple and 8 pupils like Orange.',
      '14 − 8 = 6 pupils.'
    ]
  },
  q50: {
    svg: () => drawBarChart('en'),
    prompt: 'From the bar chart "Favourite Fruits of Class 3A", arrange the fruits from MOST popular to LEAST popular. Which fruit is 3rd?',
    options: ['Strawberry', 'Apple', 'Orange', 'Banana'],
    answer: 'Orange',
    steps: [
      'From most to least: Apple (14) > Strawberry (12) > Orange (8) > Banana (6) > Grape (4).',
      'The 3rd fruit is Orange.'
    ]
  },
  q51: {
    prompt: 'In the 5-digit number "37 649", what is the value of the digit "3"?',
    options: ['300', '3000', '30 000', '30'],
    answer: '30 000',
    steps: [
      'The digit "3" is in the ten-thousands place.',
      'So its value is 30 000.'
    ]
  },
  q52: {
    prompt: 'In the 5-digit number "62 915", what is the value of the digit "9"?',
    options: ['90', '900', '9000', '90 000'],
    answer: '900',
    steps: [
      'The digit "9" is in the hundreds place.',
      'So its value is 900.'
    ]
  },
  q53: {
    prompt: 'In the 5-digit number "85 402", what is the value of the digit "5"?',
    options: ['50', '500', '5000', '50 000'],
    answer: '5000',
    steps: [
      'The digit "5" is in the thousands place.',
      'So its value is 5000.'
    ]
  },
  q54: {
    prompt: 'In the 5-digit number "19 374", what is the value of the digit "7"?',
    options: ['7', '70', '700', '7000'],
    answer: '70',
    steps: [
      'The digit "7" is in the tens place.',
      'So its value is 70.'
    ]
  },
  q55: {
    prompt: 'Use the number cards 3, 0, 5, 8, 2 to form the LARGEST 5-digit number. What is this number?',
    unit: '',
    steps: [
      'Arrange the digits from largest to smallest: 8, 5, 3, 2, 0, giving 85320.'
    ]
  },
  q56: {
    prompt: 'Use the number cards 7, 1, 0, 4, 9 to form the SMALLEST 5-digit number. What is this number?',
    unit: '',
    steps: [
      'Put the smallest non-zero digit (1) in the ten-thousands place, then arrange the rest in ascending order: 0, 4, 7, 9, giving 10479.'
    ]
  },
  q57: {
    prompt: 'Use the number cards 6, 0, 2, 9, 3 to form the SMALLEST 5-digit number. What is this number?',
    unit: '',
    steps: [
      'Put the smallest non-zero digit (2) in the ten-thousands place, then arrange the rest in ascending order: 0, 3, 6, 9, giving 20369.'
    ]
  },
  q58: {
    prompt: 'Use the number cards 5, 4, 1, 8, 0 to form the LARGEST 5-digit number. What is this number?',
    unit: '',
    steps: [
      'Arrange the digits from largest to smallest: 8, 5, 4, 1, 0, giving 85410.'
    ]
  },
  q59: {
    prompt: 'How is "forty thousand eight hundred and five" written in Arabic numerals?',
    options: ['40 850', '40 805', '48 005', '40 085'],
    answer: '40 805',
    steps: [
      'Ten-thousands: 4, thousands: 0, hundreds: 8, tens: 0, units: 5 — giving 40 805.'
    ]
  },
  q60: {
    prompt: 'Which of the following numbers is CLOSEST to 60 000?',
    options: ['58 900', '59 950', '60 200', '61 000'],
    answer: '59 950',
    steps: [
      '59 950 is only 50 away from 60 000, which is closer than all the other choices.'
    ]
  },
  q61: {
    prompt: 'Calculate: 48 × 6 = ?',
    unit: '',
    steps: [
      'Use column multiplication for 48 × 6, remembering to carry from units to tens.',
      '48 × 6 = 288.'
    ]
  },
  q62: {
    prompt: 'Calculate: 73 × 8 = ?',
    unit: '',
    steps: [
      'Use column multiplication for 73 × 8, remembering to carry.',
      '73 × 8 = 584.'
    ]
  },
  q63: {
    prompt: 'Calculate: 89 × 5 = ?',
    unit: '',
    steps: [
      'Use column multiplication for 89 × 5, remembering to carry.',
      '89 × 5 = 445.'
    ]
  },
  q64: {
    prompt: 'Calculate: 134 × 7 = ?',
    unit: '',
    steps: [
      'Use column multiplication for 134 × 7, carrying carefully across place values.',
      '134 × 7 = 938.'
    ]
  },
  q65: {
    prompt: 'Calculate: 206 × 9 = ?',
    unit: '',
    steps: [
      'Use column multiplication for 206 × 9, carrying carefully.',
      '206 × 9 = 1854.'
    ]
  },
  q66: {
    prompt: 'Calculate: 315 × 4 = ?',
    unit: '',
    steps: [
      'Use column multiplication for 315 × 4, carrying carefully.',
      '315 × 4 = 1260.'
    ]
  },
  q67: {
    prompt: 'Calculate: 428 × 3 = ?',
    unit: '',
    steps: [
      'Use column multiplication for 428 × 3, carrying carefully.',
      '428 × 3 = 1284.'
    ]
  },
  q68: {
    prompt: 'Calculate: 509 × 6 = ?',
    unit: '',
    steps: [
      'Use column multiplication for 509 × 6, carrying carefully.',
      '509 × 6 = 3054.'
    ]
  },
  q69: {
    prompt: 'A cinema ticket costs HK$145. Dad buys 5 tickets. How much does he pay altogether?',
    unit: 'HK$',
    steps: [
      'Multiply: 145 × 5 = HK$725.'
    ]
  },
  q70: {
    prompt: 'A bakery bakes 238 pineapple buns every day. How many pineapple buns does it bake in a week (7 days)?',
    unit: 'buns',
    steps: [
      'There are 7 days in a week: 238 × 7 = 1666 buns.'
    ]
  },
  q71: {
    prompt: 'Calculate: 87 ÷ 4 = ?',
    steps: [
      'Using long division for 87 ÷ 4: 4 × 21 = 84.',
      'Remainder: 87 − 84 = 3, so the quotient is 21 and the remainder is 3.'
    ]
  },
  q72: {
    prompt: 'Calculate: 95 ÷ 6 = ?',
    steps: [
      'Using long division for 95 ÷ 6: 6 × 15 = 90.',
      'Remainder: 95 − 90 = 5, so the quotient is 15 and the remainder is 5.'
    ]
  },
  q73: {
    prompt: 'Calculate: 149 ÷ 3 = ?',
    steps: [
      'Using long division for 149 ÷ 3: 3 × 49 = 147.',
      'Remainder: 149 − 147 = 2, so the quotient is 49 and the remainder is 2.'
    ]
  },
  q74: {
    prompt: 'Calculate: 275 ÷ 4 = ?',
    steps: [
      'Using long division for 275 ÷ 4: 4 × 68 = 272.',
      'Remainder: 275 − 272 = 3, so the quotient is 68 and the remainder is 3.'
    ]
  },
  q75: {
    prompt: 'Calculate: 386 ÷ 7 = ?',
    steps: [
      'Using long division for 386 ÷ 7: 7 × 55 = 385.',
      'Remainder: 386 − 385 = 1, so the quotient is 55 and the remainder is 1.'
    ]
  },
  q76: {
    prompt: 'Calculate: 419 ÷ 8 = ?',
    steps: [
      'Using long division for 419 ÷ 8: 8 × 52 = 416.',
      'Remainder: 419 − 416 = 3, so the quotient is 52 and the remainder is 3.'
    ]
  },
  q77: {
    prompt: 'Calculate: 527 ÷ 9 = ?',
    steps: [
      'Using long division for 527 ÷ 9: 9 × 58 = 522.',
      'Remainder: 527 − 522 = 5, so the quotient is 58 and the remainder is 5.'
    ]
  },
  q78: {
    prompt: 'Calculate: 614 ÷ 5 = ?',
    steps: [
      'Using long division for 614 ÷ 5: 5 × 122 = 610.',
      'Remainder: 614 − 610 = 4, so the quotient is 122 and the remainder is 4.'
    ]
  },
  q79: {
    prompt: 'A teacher has 246 pencils and shares them equally among 6 groups of pupils. How many pencils does each group get?',
    unit: 'pencils',
    steps: [
      'Divide: 246 ÷ 6 = 41 pencils.'
    ]
  },
  q80: {
    prompt: '185 apples are packed into boxes of 8. At most how many full boxes can be packed?',
    unit: 'boxes',
    steps: [
      '185 ÷ 8 = 23 ... 1. The remaining 1 apple is not enough for a full box, so at most 23 full boxes can be packed.'
    ]
  },
  q81: {
    prompt: 'Calculate: 150 − 24 × 5 = ?',
    unit: '',
    steps: [
      'Multiply before subtracting: 24 × 5 = 120.',
      '150 − 120 = 30.'
    ]
  },
  q82: {
    prompt: 'Calculate: (36 + 19) × 4 = ?',
    unit: '',
    steps: [
      'Calculate inside the brackets first: 36 + 19 = 55.',
      '55 × 4 = 220.'
    ]
  },
  q83: {
    prompt: 'Calculate: 85 + 17 × 6 = ?',
    unit: '',
    steps: [
      'Multiply before adding: 17 × 6 = 102.',
      '85 + 102 = 187.'
    ]
  },
  q84: {
    prompt: 'Calculate: (100 − 28) × 3 = ?',
    unit: '',
    steps: [
      'Calculate inside the brackets first: 100 − 28 = 72.',
      '72 × 3 = 216.'
    ]
  },
  q85: {
    prompt: 'Calculate: 240 − 35 × 6 = ?',
    unit: '',
    steps: [
      'Multiply before subtracting: 35 × 6 = 210.',
      '240 − 210 = 30.'
    ]
  },
  q86: {
    prompt: 'There are 12 stickers in a pack. Older sister bought 5 packs and gave 18 stickers to younger sister. How many stickers are left?',
    unit: 'stickers',
    steps: [
      'Find total stickers bought: 12 × 5 = 60.',
      'Subtract those given away: 60 − 18 = 42 stickers.'
    ]
  },
  q87: {
    prompt: 'Look at the diagram below. What fraction of the whole circle is shaded blue?',
    steps: [
      'The circle is divided into 6 equal parts and 5 parts are shaded blue, so the fraction is 5/6.'
    ]
  },
  q88: {
    prompt: 'Look at the diagram below. What fraction of the whole circle is shaded blue?',
    steps: [
      'The circle is divided into 5 equal parts and 2 parts are shaded blue, so the fraction is 2/5.'
    ]
  },
  q89: {
    prompt: 'Calculate: 3/7 + 2/7 = ?',
    steps: [
      'Keep the denominator 7 unchanged and add the numerators: 3 + 2 = 5, giving 5/7.'
    ]
  },
  q90: {
    prompt: 'Calculate: 11/12 − 4/12 = ?',
    steps: [
      'Keep the denominator 12 unchanged and subtract the numerators: 11 − 4 = 7, giving 7/12.'
    ]
  },
  q91: {
    prompt: 'Convert: 5 km 200 m = ______ m',
    unit: 'm',
    steps: [
      '1 km = 1000 m, so 5000 + 200 = 5200 m.'
    ]
  },
  q92: {
    prompt: 'Convert: 2 km 8 m = ______ m',
    unit: 'm',
    steps: [
      '2 km = 2000 m, so 2000 + 8 = 2008 m.'
    ]
  },
  q93: {
    prompt: 'Convert: 7 cm 3 mm = ______ mm',
    unit: 'mm',
    steps: [
      '7 cm = 70 mm, so 70 + 3 = 73 mm.'
    ]
  },
  q94: {
    prompt: 'Convert: 90 mm = ______ cm',
    unit: 'cm',
    steps: [
      '10 mm = 1 cm, so 90 ÷ 10 = 9 cm.'
    ]
  },
  q95: {
    prompt: 'Look at the diagram below. What is the length of the pencil in millimetres (mm)?',
    unit: 'mm',
    steps: [
      'The tip aligns with 8 small divisions past 4 cm, which is 48 mm.'
    ]
  },
  q96: {
    prompt: 'Look at the diagram below. What is the length of the pencil in millimetres (mm)?',
    unit: 'mm',
    steps: [
      'The tip aligns with 2 small divisions past 7 cm, which is 72 mm.'
    ]
  },
  q97: {
    prompt: 'The clock shows 8:30 a.m. How many more minutes until 9:00 a.m.?',
    unit: 'min',
    steps: [
      'From 8:30 a.m. to 9:00 a.m. is 30 minutes.'
    ]
  },
  q98: {
    prompt: 'The clock shows 10:40 a.m. How many more minutes until 11:00 a.m.?',
    unit: 'min',
    steps: [
      '60 − 40 = 20 minutes.'
    ]
  },
  q99: {
    prompt: 'The clock shows 3:20 a.m. How many more minutes until 4:00 a.m.?',
    unit: 'min',
    steps: [
      '60 − 20 = 40 minutes.'
    ]
  },
  q100: {
    prompt: 'How is "9:05 p.m." written in the 24-hour clock?',
    options: ['09:05', '19:05', '21:05', '21:50'],
    answer: '21:05',
    steps: [
      'Add 12 to the hour: 9 + 12 = 21, keeping 05 minutes unchanged, giving 21:05.'
    ]
  },
  q101: {
    prompt: 'How is "14:40" (24-hour clock) expressed in the 12-hour clock?',
    options: ['2:40 a.m.', '2:40 p.m.', '4:40 p.m.', '10:40 p.m.'],
    answer: '2:40 p.m.',
    steps: [
      '14 − 12 = 2, so it is 2:40 p.m.'
    ]
  },
  q102: {
    prompt: 'Convert: 3 min 25 s = ______ s',
    unit: 's',
    steps: [
      '3 minutes = 180 seconds, so 180 + 25 = 205 seconds.'
    ]
  },
  q103: {
    prompt: '140 seconds is equal to 2 minutes and how many seconds?',
    unit: 's',
    steps: [
      '2 minutes = 120 seconds, so 140 − 120 = 20 seconds.'
    ]
  },
  q104: {
    prompt: 'Recess starts at 10:15 a.m. and ends at 10:35 a.m. How long is recess?',
    unit: 'min',
    steps: [
      '35 − 15 = 20 minutes.'
    ]
  },
  q105: {
    svg: () => drawBeaker(1000, 400, 100, 'en'),
    prompt: 'There is 400 mL of water in the beaker. How many more millilitres of water are needed to make exactly 1 L?',
    unit: 'mL',
    steps: [
      '1 L = 1000 mL, so 1000 − 400 = 600 mL.'
    ]
  },
  q106: {
    svg: () => drawBeaker(1000, 850, 100, 'en'),
    prompt: 'There is 850 mL of water in the beaker. How many more millilitres of water are needed to make exactly 1 L?',
    unit: 'mL',
    steps: [
      '1000 − 850 = 150 mL.'
    ]
  },
  q107: {
    prompt: 'Convert: 3 L 70 mL = ______ mL',
    unit: 'mL',
    steps: [
      '3 L = 3000 mL, so 3000 + 70 = 3070 mL.'
    ]
  },
  q108: {
    prompt: 'A bottle of milk contains 250 mL. How many millilitres are in 4 identical bottles of milk?',
    unit: 'mL',
    steps: [
      '250 × 4 = 1000 mL (which is exactly 1 L).'
    ]
  },
  q109: {
    prompt: 'A water bottle has 1 L 200 mL of water. After drinking 500 mL, how many millilitres of water remain?',
    unit: 'mL',
    steps: [
      '1 L 200 mL = 1200 mL, so 1200 − 500 = 700 mL.'
    ]
  },
  q110: {
    prompt: 'Convert: 4 kg 60 g = ______ g',
    unit: 'g',
    steps: [
      '4 kg = 4000 g, so 4000 + 60 = 4060 g.'
    ]
  },
  q111: {
    prompt: 'A box of oranges weighs 3 kg 400 g and a box of apples weighs 2 kg 900 g. What is their total weight in grams?',
    unit: 'g',
    steps: [
      '3400 + 2900 = 6300 g.'
    ]
  },
  q112: {
    prompt: 'About how heavy is a pupil’s schoolbag? Choose the most reasonable weight.',
    options: ['3 g', '30 g', '3 kg', '300 kg'],
    answer: '3 kg',
    steps: [
      'A primary pupil’s schoolbag with textbooks usually weighs around 2 to 4 kg.'
    ]
  },
  q113: {
    prompt: 'Each lemon weighs 120 g. How much do 5 lemons weigh altogether?',
    unit: 'g',
    steps: [
      '120 × 5 = 600 g.'
    ]
  },
  q114: {
    prompt: 'A puppy weighs 4 kg and a kitten weighs 2500 g. How many grams heavier is the puppy than the kitten?',
    unit: 'g',
    steps: [
      '4 kg = 4000 g, so 4000 − 2500 = 1500 g.'
    ]
  },
  q115: {
    prompt: 'A burger costs HK$24.50 and a soft drink costs HK$12.50. How much do both items cost altogether?',
    options: ['HK$36.00', 'HK$37.00', 'HK$36.50', 'HK$38.00'],
    answer: 'HK$37.00',
    steps: [
      '50¢ + 50¢ = HK$1.00.',
      'HK$24 + HK$12 + HK$1 = HK$37.00.'
    ]
  },
  q116: {
    prompt: 'A box of colour pencils costs HK$42.80. If you pay with a HK$100 note, how much change should you get?',
    options: ['HK$57.20', 'HK$58.20', 'HK$67.20', 'HK$57.80'],
    answer: 'HK$57.20',
    steps: [
      'Rewrite HK$100 as 99 dollars and 100 cents: 100¢ − 80¢ = 20¢, and 99 − 42 = 57 dollars, giving HK$57.20.'
    ]
  },
  q117: {
    prompt: 'Each sticker costs HK$8. How much do 15 stickers cost altogether?',
    unit: 'HK$',
    steps: [
      '15 × 8 = HK$120.'
    ]
  },
  q118: {
    prompt: 'Mum paid HK$100 for 4 identical loaves of bread and received HK$52 in change. How much did each loaf cost?',
    unit: 'HK$',
    steps: [
      'Total cost of 4 loaves: 100 − 52 = HK$48.',
      'Cost of each loaf: 48 ÷ 4 = HK$12.'
    ]
  },
  q119: {
    prompt: 'Look at the angle shown below. What type of angle is it?',
    options: ['Acute angle', 'Right angle', 'Obtuse angle', 'Straight angle'],
    answer: 'Acute angle',
    steps: [
      'This angle is smaller than a right angle (90°), so it is an acute angle.'
    ]
  },
  q120: {
    prompt: 'Look at the angle shown below. What type of angle is it?',
    options: ['Acute angle', 'Right angle', 'Obtuse angle', 'Round angle'],
    answer: 'Right angle',
    steps: [
      'The square corner symbol indicates a 90° right angle.'
    ]
  },
  q121: {
    prompt: 'Which of the following angles is LARGER than a right angle?',
    options: ['Acute angle', 'Right angle', 'Obtuse angle', 'None of the above'],
    answer: 'Obtuse angle',
    steps: [
      'An obtuse angle is larger than a right angle (90°), whereas an acute angle is smaller.'
    ]
  },
  q122: {
    prompt: 'How many right angles does a rectangle have?',
    unit: '',
    steps: [
      'All four interior angles of a rectangle are right angles, so there are 4.'
    ]
  },
  q123: {
    prompt: 'At 3:00 on a clock face, what type of angle do the hour hand and minute hand form?',
    options: ['Acute angle', 'Right angle', 'Obtuse angle', 'Straight angle'],
    answer: 'Right angle',
    steps: [
      'At 3:00, the hour hand points at 3 and the minute hand points at 12, forming an exact 90° right angle.'
    ]
  },
  q124: {
    prompt: 'Which statement about parallelograms and rectangles is CORRECT?',
    options: [
      'A rectangle is a type of parallelogram',
      'A parallelogram must have four right angles',
      'A trapezium is a type of parallelogram',
      'A square is not a parallelogram'
    ],
    answer: 'A rectangle is a type of parallelogram',
    steps: [
      'A rectangle has two pairs of parallel opposite sides, so it fits the definition of a parallelogram.'
    ]
  },
  q125: {
    prompt: 'Which shape ALWAYS has four equal sides AND four right angles?',
    options: ['Rectangle', 'Parallelogram', 'Square', 'Trapezium'],
    answer: 'Square',
    steps: [
      'A square has 4 equal sides and 4 right angles.'
    ]
  },
  q126: {
    prompt: 'If a quadrilateral has ONLY ONE pair of parallel opposite sides, which name CANNOT be used for it?',
    options: ['Quadrilateral', 'Trapezium', 'Parallelogram', 'Polygon'],
    answer: 'Parallelogram',
    steps: [
      'A parallelogram must have TWO pairs of parallel opposite sides.'
    ]
  },
  q127: {
    prompt: 'A rectangle is 9 cm long and 4 cm wide. What is the total length of all four sides (perimeter) in cm?',
    unit: 'cm',
    steps: [
      'Opposite sides of a rectangle are equal: 9 + 4 + 9 + 4 = 26 cm.'
    ]
  },
  q128: {
    prompt: 'A square has a side length of 7 cm. What is the total length of all four sides (perimeter) in cm?',
    unit: 'cm',
    steps: [
      'All four sides of a square are equal: 7 × 4 = 28 cm.'
    ]
  },
  q129: {
    prompt: 'A triangle has sides of lengths 6 cm, 6 cm, and 8 cm. What type of triangle is it?',
    options: ['Equilateral triangle', 'Isosceles triangle', 'Scalene triangle', 'Square'],
    answer: 'Isosceles triangle',
    steps: [
      'It has two equal sides (6 cm each), so it is an isosceles triangle.'
    ]
  },
  q130: {
    prompt: 'An equilateral triangle is ALSO which type of triangle?',
    options: ['Isosceles triangle', 'Right-angled triangle', 'Obtuse-angled triangle', 'Scalene triangle'],
    answer: 'Isosceles triangle',
    steps: [
      'An equilateral triangle has 3 equal sides, which also satisfies "at least 2 equal sides", so it is also an isosceles triangle!'
    ]
  },
  q131: {
    prompt: 'Each side of an equilateral triangle is 9 cm long. What is the total length of its three sides in cm?',
    unit: 'cm',
    steps: [
      '9 × 3 = 27 cm.'
    ]
  },
  q132: {
    prompt: 'A triangle has sides 3 cm, 4 cm, and 5 cm, and it has one right angle. What type of triangle is it?',
    options: ['Equilateral triangle', 'Isosceles triangle', 'Right-angled triangle', 'Obtuse-angled triangle'],
    answer: 'Right-angled triangle',
    steps: [
      'A triangle with one right angle is called a right-angled triangle.'
    ]
  },
  q133: {
    prompt: 'If you join 3 sticks of length 8 cm end-to-end, what shape can you make?',
    options: ['Isosceles right-angled triangle', 'Equilateral triangle', 'Square', 'Scalene triangle'],
    answer: 'Equilateral triangle',
    steps: [
      'Three equal sides form an equilateral triangle.'
    ]
  },
  q134: {
    svg: () => drawCompassMap('en'),
    prompt: 'Look at the direction map. In which direction is the MTR station from the School?',
    options: ['East', 'South', 'West', 'North'],
    answer: 'South',
    steps: [
      'The MTR station is directly below the School, which is South on the compass.'
    ]
  },
  q135: {
    svg: () => drawCompassMap('en'),
    prompt: 'Look at the direction map. In which direction is the School from the Park?',
    options: ['East', 'South', 'West', 'North'],
    answer: 'East',
    steps: [
      'The School is to the right of the Park, which is East.'
    ]
  },
  q136: {
    prompt: 'May is facing North. She turns left by one right angle (90°). Which direction is she facing now?',
    options: ['East', 'South', 'West', 'North'],
    answer: 'West',
    steps: [
      'When facing North, West is to your left and East is to your right.'
    ]
  },
  q137: {
    prompt: 'Chi Wah is facing South. He turns around (half a turn, 180°). Which direction is he facing now?',
    options: ['East', 'South', 'West', 'North'],
    answer: 'North',
    steps: [
      'South and North are opposite directions, so turning around faces North.'
    ]
  },
  q138: {
    prompt: 'The sun rises in the East. In the morning, when you stand facing the sun, which direction is behind you?',
    options: ['East', 'South', 'West', 'North'],
    answer: 'West',
    steps: [
      'When you face East, the opposite direction behind you is West.'
    ]
  },
  q139: {
    svg: () => drawBarChart('en'),
    prompt: 'Look at the bar chart. How many pupils like "Apple"?',
    unit: 'pupils',
    steps: [
      'The bar for Apple reaches 14 on the vertical axis, so there are 14 pupils.'
    ]
  },
  q140: {
    svg: () => drawBarChart('en'),
    prompt: 'Look at the bar chart. How many pupils like "Orange"?',
    unit: 'pupils',
    steps: [
      'The bar for Orange reaches 8 on the vertical axis, so there are 8 pupils.'
    ]
  },
  q141: {
    svg: () => drawBarChart('en'),
    prompt: 'Look at the bar chart. How many pupils like "Banana"?',
    unit: 'pupils',
    steps: [
      'The bar for Banana reaches 6 on the vertical axis, so there are 6 pupils.'
    ]
  },
  q142: {
    svg: () => drawBarChart('en'),
    prompt: 'Look at the bar chart. How many pupils like "Grape"?',
    unit: 'pupils',
    steps: [
      'The bar for Grape reaches 4 on the vertical axis, so there are 4 pupils.'
    ]
  },
  q143: {
    svg: () => drawBarChart('en'),
    prompt: 'Look at the bar chart. How many times as many pupils like "Strawberry" as "Banana"?',
    unit: 'times',
    steps: [
      'Strawberry has 12 pupils and Banana has 6 pupils: 12 ÷ 6 = 2 times.'
    ]
  },
  q144: {
    svg: () => drawBarChart('en'),
    prompt: 'Look at the bar chart. How many times as many pupils like "Orange" as "Grape"?',
    unit: 'times',
    steps: [
      'Orange has 8 pupils and Grape has 4 pupils: 8 ÷ 4 = 2 times.'
    ]
  },
  q145: {
    svg: () => drawBarChart('en'),
    prompt: 'Look at the bar chart. What is the difference between the number of pupils who like "Apple" and "Grape"?',
    unit: 'pupils',
    steps: [
      'Apple has 14 pupils and Grape has 4 pupils: 14 − 4 = 10 pupils.'
    ]
  },
  q146: {
    svg: () => drawBarChart('en'),
    prompt: 'Look at the bar chart. How many pupils like "Strawberry" and "Grape" altogether?',
    unit: 'pupils',
    steps: [
      '12 + 4 = 16 pupils.'
    ]
  },
  q147: {
    svg: () => drawBarChart('en'),
    prompt: 'Look at the bar chart. How many pupils like "Banana" and "Grape" altogether?',
    unit: 'pupils',
    steps: [
      '6 + 4 = 10 pupils.'
    ]
  },
  q148: {
    svg: () => drawBarChart('en'),
    prompt: 'Look at the bar chart. How many pupils does each large division on the vertical axis represent?',
    options: ['1 pupil', '2 pupils', '4 pupils', '5 pupils'],
    answer: '2 pupils',
    steps: [
      'The vertical axis goes 0, 2, 4, 6… increasing by 2 each time, so each division represents 2 pupils.'
    ]
  },
  q149: {
    svg: () => drawBarChart('en'),
    prompt: 'If Class 3A wants to buy the TWO most popular fruits for a class party, which two should they buy?',
    options: ['Apple and Orange', 'Strawberry and Orange', 'Apple and Strawberry', 'Banana and Grape'],
    answer: 'Apple and Strawberry',
    steps: [
      'Apple (14 pupils) and Strawberry (12 pupils) are the two most popular fruits.'
    ]
  },
  q150: {
    svg: () => drawBarChart('en'),
    prompt: 'If 2 new pupils join Class 3A and both choose "Orange", how many pupils like "Orange" now?',
    unit: 'pupils',
    steps: [
      'Originally 8 pupils liked Orange; adding 2 new pupils gives 8 + 2 = 10 pupils.'
    ]
  }
};

export function getLocalizedStrandMeta(lang = getLang()) {
  return lang === 'en' ? STRAND_META_EN : STRAND_META;
}

export function getLocalizedQuestions(lang = getLang()) {
  if (lang !== 'en') return QUESTIONS;
  return QUESTIONS.map((q) => {
    const en = QUESTIONS_EN[q.id];
    if (!en) return q;
    return {
      ...q,
      strandLabel: STRAND_LABEL_EN[q.strand] || q.strandLabel,
      topic: TOPIC_EN_MAP[q.topic] || q.topic,
      ...en
    };
  });
}
