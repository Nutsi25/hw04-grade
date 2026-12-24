// პროგრამა ქულის მიხედვით ადგენს შეფასებას
const score = 91; 

let grade;
if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "F";
} else {
  grade = "FX";
}

const status = score >= 51 ? "passed" : "not passed";

let message;
switch (grade) {
  case "A":
    message = "შესანიშნავი!";
    break;
  case "B":
    message = "ძალიან კარგი";
    break;
  case "C":
    message = "კარგი";
    break;
  case "D":
    message = "დამაკმაყოფილებელი";
    break;
  case "E":
    message = "საკმარისი";
    break;
  case "F":
    message = "ვერ ჩააბარე";
    break;
  default:
    message = "უცნობი შეფასება";
    break;
}

console.log(`ქულა: ${score} | შეფასება: ${grade} | ${status} | ${message}`);
