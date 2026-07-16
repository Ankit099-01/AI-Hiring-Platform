const assessmentData = {
  id: 1,

  company: "Google",

  jobRole: "Frontend Developer",

  duration: {
    value: 60,
    unit: "Minutes"
},

  difficulty: "Medium",

  totalQuestions: 10,

  autoSave: true,

  sections: [
    {
      id: 1,

      title: "Technical MCQ",

      type: "mcq",

      totalQuestions: 6,

      questions: [
        {
          id: 1,
          question: "Which hook is used for state management in React?",
          options: [
            "useEffect",
            "useState",
            "useMemo",
            "useRef",
          ],
          correctAnswer: "useState",
        },

        {
          id: 2,
          question: "Which company developed React?",
          options: [
            "Google",
            "Facebook",
            "Microsoft",
            "Netflix",
          ],
          correctAnswer: "Facebook",
        },
      ],
    },

    {
      id: 2,

      title: "Subjective",

      type: "subjective",

      totalQuestions: 4,

      questions: [
        {
          id: 7,

          question:
            "Explain the Virtual DOM in your own words.",

          maxWords: 300,
        },

        {
          id: 8,

          question:
            "Describe one project that you are most proud of.",

          maxWords: 300,
        },
      ],
    },
  ],
};

export default assessmentData;