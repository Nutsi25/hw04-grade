// ქულის გადაყვანა შეფასების ასოში (A-F) და გამსვლელი/ჩაუბარებელი სტატუსის განსაზღვრა

const PASS_SCORE = 51;

function getGrade(score) {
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
    grade = "E";
  } else {
    grade = "F";
  }
  return grade;
}

function getMessage(grade) {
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
    message = "უცნობი შეფასება.";
    break;
  }
  return message;
}

const scores = [0, 50, 51, 75, 91, 100];

for (const score of scores) {
  const grade = getGrade(score);
  const status = score >= PASS_SCORE ? "passed" : "not passed";
  const message = getMessage(grade);
  console.log(`ქულა: ${score} | შეფასება: ${grade} | ${status} | ${message}`);
}
