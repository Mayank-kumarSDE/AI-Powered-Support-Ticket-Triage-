import { loadRules } from "../utils/loadRules";

export class TicketAnalyzer {
  private rules = loadRules();

  analyze(text: string) {
    const words = text.toLowerCase().split(/\s+/);

    const categoryScores: Record<string, number> = {};
    let totalMatches = 0;
    const signals: string[] = [];

    // Classification
    for (const [category, keywords] of Object.entries(this.rules.categories)) {
      categoryScores[category] = 0;

      for (const word of words) {
        if ((keywords as string[]).includes(word)) {
          categoryScores[category]++;
          totalMatches++;
          if (!signals.includes(word)) signals.push(word);
        }
      }
    }

    let category = "Other";
    let maxScore = 0;

    for (const [cat, score] of Object.entries(categoryScores)) {
      if (score > maxScore) {
        maxScore = score;
        category = cat;
      }
    }

    // Urgency detection
    let isUrgent = words.some(word => {
      const match = this.rules.urgency_keywords.includes(word);
      if (match && !signals.includes(word)) signals.push(word);
      return match;
    });

    // Customization twist: Security automatically gets P0
    let priority = "P3";

    if (category === "Security") {
      isUrgent = true;
      priority = "P0";
    } else {
      // Priority calculation
      const weight = this.rules.category_weights[category] || 1;
      const score = weight + (isUrgent ? 3 : 0);

      if (score >= 5) priority = "P0";
      else if (score >= 4) priority = "P1";
      else if (score >= 3) priority = "P2";
    }

    // Confidence score
    const confidence = words.length === 0
      ? 0
      : Math.min(1, totalMatches / words.length);

    return {
      category,
      isUrgent,
      priority,
      confidence,
      signals
    };
  }
}