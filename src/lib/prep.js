import prep from "../data/prep.json";

const ROOM_TOPIC = {
  aptitude: "Aptitude",
  technical: "Technical",
  coding: "DSA",
  hr: "Behavioural",
  interview: "Communication",
  "soft-skills": null,
  "skill-gap": null,
};

function topicGuide(topic) {
  return (
    prep.topics[topic] || {
      prepare: `Practise ${topic}, then take the matching room again.`,
      to: "/skill-gap",
      action: "Open skill gap",
    }
  );
}

export function roleById(id) {
  return prep.roles.find((role) => role.id === id) || null;
}

export function interestById(id) {
  return prep.interests.find((item) => item.id === id) || null;
}

export function weakAreas(college) {
  const byId = Object.fromEntries((college.questions || []).map((q) => [q.id, q]));
  const misses = {};

  function add(topic, count = 1) {
    if (!topic) return;
    misses[topic] = (misses[topic] || 0) + count;
  }

  for (const attempt of college.attempts || []) {
    if (Array.isArray(attempt.metrics) && attempt.metrics.length) {
      for (const metric of attempt.metrics) {
        const failed = metric.ok === false || (typeof metric.score === "number" && metric.score < 60);
        if (failed) add(metric.parameter);
      }
      continue;
    }
    const rows = Array.isArray(attempt.detail) ? attempt.detail.filter((row) => row && typeof row !== "string") : [];
    if (rows.length) {
      for (const row of rows) {
        const failed = row.ok === false || (typeof row.score === "number" && row.score < 60);
        if (!failed) continue;
        const question = byId[row.id];
        add(row.category || question?.category || ROOM_TOPIC[attempt.room] || attempt.room);
      }
      continue;
    }
    if ((attempt.kind === "test" || attempt.kind === "interview") && Number(attempt.score) < 60) {
      add(ROOM_TOPIC[attempt.room]);
    }
  }

  const hasSkillGapAttempt = (college.attempts || []).some((attempt) => attempt.room === "skill-gap");
  if (!hasSkillGapAttempt) {
    for (const topic of college.skillGap?.needsWork || []) add(topic);
  }

  return Object.entries(misses)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([topic, count]) => ({
      topic,
      count,
      ...topicGuide(topic),
    }));
}

export { prep };
