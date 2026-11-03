// OxfordAQA International A-Level Mathematics (9660) — AS, PSM1.
// Topic 3.2.7 "Kinematics": 24 questions, 8 per tier, six per statement.
module.exports = {
  subject: "mathematics-ial",
  level: "AS",
  topicSlug: "3-2-7",
  title: "Kinematics — Topic Questions",
  questions: [
    // 3.2.7.1 Constant acceleration (suvat)
    { st: "3.2.7.1", d: "check", q: "Which quantity does the equation v = u + at leave out?", o: ["Displacement", "Acceleration", "Time", "Initial velocity"], c: 0, e: "That equation links u, v, a and t only, so it is the one to use when displacement is not involved." },
    { st: "3.2.7.1", d: "check", q: "The five constant-acceleration quantities are which set?", o: ["Displacement, momentum, impulse, force and time","Displacement, initial velocity, final velocity, acceleration and time","Mass, force, acceleration, time and distance","Speed, distance, time, mass and force"], c: 1, e: "The suvat equations each relate four of these five, so listing what you know identifies the equation to use." },
    { st: "3.2.7.1", d: "drill", q: "A body starts from rest with acceleration 2 m/s^2 for 5 s. What is its final velocity?", o: ["25 m/s","20 m/s","10 m/s","7 m/s"], c: 2, e: "The equation v = u + at gives 0 plus 2 times 5, which is 10 m/s." },
    { st: "3.2.7.1", d: "drill", q: "A body accelerates from 10 m/s to 30 m/s in 4 s. What is its acceleration?", o: ["10 m/s^2","2.5 m/s^2","20 m/s^2","5 m/s^2"], c: 3, e: "The change in velocity is 20 m/s over 4 s, so the acceleration is 5 m/s^2." },
    { st: "3.2.7.1", d: "exam", q: "A body has initial velocity 5 m/s and acceleration 3 m/s^2 for 4 s. How far does it travel?", o: ["44 m", "32 m", "20 m", "68 m"], c: 0, e: "Using s = ut + half a t squared gives 20 plus 24, which is 44 m." },
    { st: "3.2.7.1", d: "exam", q: "A car travelling at 20 m/s brakes at 4 m/s^2. How far does it travel before stopping?", o: ["25 m","50 m","100 m","80 m"], c: 1, e: "The car takes 5 s to stop, and the distance is 20 times 5 minus 2 times 25, which is 50 m." },

    // 3.2.7.2 Kinematics graphs
    { st: "3.2.7.2", d: "check", q: "The gradient of a velocity-time graph gives which quantity?", o: ["Force","Displacement","Acceleration","Distance"], c: 2, e: "Gradient is the rate of change of velocity, which is exactly acceleration." },
    { st: "3.2.7.2", d: "check", q: "The area under a velocity-time graph gives which quantity?", o: ["Jerk","Mass","Acceleration","Displacement"], c: 3, e: "Velocity multiplied by time is displacement, and the area accumulates that product." },
    { st: "3.2.7.2", d: "drill", q: "A velocity-time graph rises from 4 m/s to 12 m/s over 4 s. What is the acceleration?", o: ["2 m/s^2", "3 m/s^2", "8 m/s^2", "4 m/s^2"], c: 0, e: "The gradient is the change of 8 over 4 s, which is 2 m/s^2." },
    { st: "3.2.7.2", d: "drill", q: "A velocity-time graph is flat at 6 m/s for 10 s. How far does the object travel?", o: ["600 m","60 m","16 m","6 m"], c: 1, e: "The area is the rectangle 6 by 10, which is 60 m." },
    { st: "3.2.7.2", d: "exam", q: "A velocity-time graph falls steadily from 20 m/s to 0 over 5 s. How far does the object travel?", o: ["20 m","4 m","50 m","100 m"], c: 2, e: "The area is the triangle with base 5 and height 20, giving 50 m." },
    { st: "3.2.7.2", d: "exam", q: "On a displacement-time graph, what does a horizontal line tell you?", o: ["The object is moving at constant speed backwards","The object has returned to the start","The object is accelerating","The object is at rest"], c: 3, e: "Displacement is not changing, so the velocity is zero and the object is stationary." },

    // 3.2.7.3 Vertical motion under gravity
    { st: "3.2.7.3", d: "check", q: "What is the acceleration of a particle moving freely under gravity, taking downward as positive?", o: ["9.8 m/s^2 downward", "0", "9.8 m/s^2 upward", "Depends on the mass"], c: 0, e: "Gravity gives every free particle the same downward acceleration of 9.8 m/s^2 regardless of mass." },
    { st: "3.2.7.3", d: "check", q: "At the highest point of vertical motion, which statement is true?", o: ["Velocity and acceleration are both zero", "Velocity is zero but acceleration is not", "Both are maximum", "Acceleration is zero but velocity is not"], c: 1, e: "The velocity is momentarily zero, yet gravity still acts, so the acceleration remains 9.8 m/s^2 downward." },
    { st: "3.2.7.3", d: "drill", q: "A ball is dropped from rest. What is its speed after 3 s, taking g as 9.8?", o: ["3 m/s","44.1 m/s","29.4 m/s","9.8 m/s"], c: 2, e: "The speed is 9.8 times 3, which is 29.4 m/s." },
    { st: "3.2.7.3", d: "drill", q: "A ball is thrown upward at 20 m/s. How long does it take to reach its highest point, taking g as 9.8?", o: ["1.02 s","4.08 s","0.49 s","2.04 s"], c: 3, e: "The velocity falls to zero, so the time is 20 divided by 9.8, about 2.04 s." },
    { st: "3.2.7.3", d: "exam", q: "A ball is thrown upward at 20 m/s. What is its greatest height above the launch point, taking g as 9.8?", o: ["20.4 m", "40.8 m", "10.2 m", "2.04 m"], c: 0, e: "The height is u squared divided by twice g, which is 400 over 19.6, about 20.4 m." },
    { st: "3.2.7.3", d: "exam", q: "A ball thrown upward at 20 m/s returns to the launch level. How long is it in the air, taking g as 9.8?", o: ["1.02 s","4.08 s","2.04 s","8.16 s"], c: 1, e: "The upward journey takes about 2.04 s and symmetry doubles it, giving about 4.08 s." },

    // 3.2.7.4 Variable acceleration, including calculus
    { st: "3.2.7.4", d: "check", q: "Velocity is which derivative of displacement?", o: ["The integral of time","The square of displacement","The first derivative with respect to time","The second derivative with respect to time"], c: 2, e: "Velocity is ds/dt, the rate of change of displacement." },
    { st: "3.2.7.4", d: "check", q: "Acceleration is which derivative with respect to time?", o: ["The second derivative of velocity","The integral of displacement","The first derivative of displacement","The first derivative of velocity"], c: 3, e: "Acceleration is dv/dt, which is also the second derivative of displacement." },
    { st: "3.2.7.4", d: "drill", q: "A particle has displacement s = 3t^2. What is its velocity at t = 2?", o: ["12", "6", "6t", "24"], c: 0, e: "Differentiating gives v = 6t, and at t = 2 that is 12." },
    { st: "3.2.7.4", d: "drill", q: "A particle has velocity v = 4t + 1. What is its acceleration?", o: ["0","4","4t","1"], c: 1, e: "Differentiating the velocity gives a constant acceleration of 4, so the motion has constant acceleration." },
    { st: "3.2.7.4", d: "exam", q: "A particle has displacement s = t^3 - 6t^2. What is its acceleration at t = 2?", o: ["-12","6","0","12"], c: 2, e: "Velocity is 3t squared minus 12t and acceleration is 6t minus 12, which is 0 at t = 2." },
    { st: "3.2.7.4", d: "exam", q: "A particle has acceleration 6t and starts at 2 m/s when t = 0. What is its velocity at t = 3?", o: ["27 m/s","20 m/s","56 m/s","29 m/s"], c: 3, e: "Integrating gives 3t squared plus the starting velocity, so 27 plus 2 is 29 m/s." },
  ],
};
