/**
 * Instant rubric-based oral exam answer evaluator.
 * Evaluates typed answers against concept patterns, depth, and misconceptions.
 */

function normalizeText(input) {
  return input
    .toLowerCase()
    .replace(/[`'"()[\]{}]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function countWords(input) {
  const trimmed = input.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function matchesAnyPattern(normalizedText, patterns) {
  return patterns.some((pattern) => normalizedText.includes(pattern.toLowerCase()));
}

export function evaluateAnswer(questionObj, rawAnswer) {
  const normalized = normalizeText(rawAnswer);
  const wordCount = countWords(rawAnswer);

  const coveredConcepts = [];
  const missedConcepts = [];
  let earnedWeight = 0;
  let totalWeight = 0;

  for (const concept of questionObj.concepts) {
    totalWeight += concept.weight;
    if (matchesAnyPattern(normalized, concept.patterns)) {
      coveredConcepts.push(concept.label);
      earnedWeight += concept.weight;
    } else {
      missedConcepts.push(concept.label);
    }
  }

  let baseScore = totalWeight > 0 ? (earnedWeight / totalWeight) * 100 : 0;

  // Check for common misconceptions
  let misconceptionAlert = null;
  if (
    questionObj.misconception &&
    matchesAnyPattern(normalized, questionObj.misconception.patterns)
  ) {
    misconceptionAlert = questionObj.misconception.message;
    baseScore = Math.max(0, baseScore - 15);
  }

  // Oral exam articulation check: encourage complete explanations over 3-word fragments
  let articulationNote = null;
  if (wordCount < 8 && baseScore > 40) {
    baseScore = Math.min(baseScore, 65);
    articulationNote =
      "In a real viva, expand brief keywords into a full sentence explaining *why* or *how*.";
  }

  const score = Math.round(Math.max(0, Math.min(100, baseScore)));

  let tier;
  let followUpRemark;
  if (score >= 85) {
    tier = { label: "Exemplary", tone: "high" };
    followUpRemark = questionObj.followUp.high;
  } else if (score >= 65) {
    tier = { label: "Solid", tone: "mid" };
    followUpRemark = questionObj.followUp.mid;
  } else if (score >= 40) {
    tier = { label: "Developing", tone: "mid" };
    followUpRemark = questionObj.followUp.mid;
  } else {
    tier = { label: "Needs Review", tone: "low" };
    followUpRemark = questionObj.followUp.low;
  }

  return {
    score,
    wordCount,
    tier,
    followUpRemark,
    articulationNote,
    misconceptionAlert,
    coveredConcepts,
    missedConcepts,
    modelAnswer: questionObj.modelAnswer
  };
}

export function getOverallGrade(avgScore) {
  if (avgScore >= 85) {
    return {
      title: "Distinction",
      summary: "Outstanding oral command. You articulated core mechanisms, trade-offs, and edge cases with precision."
    };
  }
  if (avgScore >= 70) {
    return {
      title: "Merit",
      summary: "Strong viva performance. A few deeper edge-case or trade-off details would push this to Distinction."
    };
  }
  if (avgScore >= 50) {
    return {
      title: "Pass",
      summary: "Solid foundational grasp, though several answers needed sharper technical terminology and completeness."
    };
  }
  return {
    title: "Review Recommended",
    summary: "Good warm-up! Review the model oral answers for the missed concepts and retake the viva to build fluency."
  };
}
