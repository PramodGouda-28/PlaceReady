
// ==========================================
// PlaceReady - Company Preparation Roadmaps
// ==========================================

// These are preparation topics, not guaranteed
// recruitment rounds of the companies.

const companyRoadmaps = {

  tcs: {
    name: "TCS",
    description: "Build your aptitude, programming and problem-solving skills.",
    rounds: [
      {
        title: "Aptitude Preparation",
        topics: [
          "Percentages", "Profit and Loss", "Ratio and Proportion",
          "Time and Work", "Time, Speed and Distance",
          "Number Systems", "Logical Reasoning", "Verbal Ability"
        ]
      },
      {
        title: "Technical Preparation",
        topics: [
          "Programming Fundamentals", "C Programming",
          "Java Fundamentals", "Python Fundamentals", "OOP Concepts",
          "DBMS", "SQL Queries", "Operating Systems", "Computer Networks"
        ]
      },
      {
        title: "Coding Preparation",
        topics: [
          "Reverse a String", "Palindrome Number", "Prime Number",
          "Fibonacci Series", "Array Sorting", "Find Largest Element",
          "Remove Duplicate Elements", "String Manipulation"
        ]
      },
      {
        title: "Interview Preparation",
        topics: [
          "Tell Me About Yourself", "Explain Your Academic Projects",
          "Explain OOP Concepts", "Java and Python Interview Questions",
          "SQL Interview Questions", "DBMS Interview Questions",
          "Strengths and Weaknesses", "Why Do You Want to Join TCS?"
        ]
      }
    ]
  },

  infosys: {
    name: "Infosys",
    description: "Strengthen logical reasoning, technical knowledge and coding.",
    rounds: [
      {
        title: "Aptitude Preparation",
        topics: [
          "Number Series", "Percentages", "Probability",
          "Permutations and Combinations", "Time and Work",
          "Logical Reasoning", "Data Interpretation",
          "Reading Comprehension", "Sentence Correction"
        ]
      },
      {
        title: "Technical Preparation",
        topics: [
          "Programming Fundamentals", "Java Programming",
          "Python Programming", "C Programming",
          "Object-Oriented Programming", "DBMS and Normalization",
          "SQL and Joins", "Data Structures", "Operating Systems"
        ]
      },
      {
        title: "Coding Preparation",
        topics: [
          "Array Rotation", "Second Largest Element", "String Reversal",
          "Palindrome Checking", "Anagram Checking",
          "Frequency of Elements", "Searching Algorithms",
          "Sorting Algorithms", "Basic Recursion Problems"
        ]
      },
      {
        title: "Interview Preparation",
        topics: [
          "Self Introduction", "Explain Your Projects",
          "OOP Interview Questions", "Java and Python Questions",
          "SQL Query Practice", "Data Structures Questions",
          "Problem-Solving Discussion", "HR Interview Questions"
        ]
      }
    ]
  },

  wipro: {
    name: "Wipro",
    description: "Improve programming fundamentals, aptitude and communication.",
    rounds: [
      {
        title: "Aptitude Preparation",
        topics: [
          "Quantitative Aptitude", "Percentages", "Ratio and Proportion",
          "Profit and Loss", "Time and Work", "Logical Reasoning",
          "Analytical Reasoning", "Verbal Ability", "Reading Comprehension"
        ]
      },
      {
        title: "Technical Preparation",
        topics: [
          "C Programming", "Java Fundamentals", "Python Fundamentals",
          "OOP Concepts", "DBMS", "SQL Queries", "Data Structures",
          "Operating Systems", "Computer Networks"
        ]
      },
      {
        title: "Coding Preparation",
        topics: [
          "Even and Odd Numbers", "Prime Number Checking",
          "Factorial Program", "Fibonacci Series", "Reverse a Number",
          "Array Operations", "String Operations", "Searching and Sorting"
        ]
      },
      {
        title: "Interview Preparation",
        topics: [
          "Self Introduction", "Explain Your Projects",
          "Programming Fundamentals", "OOP Concepts",
          "Database Questions", "Technical Problem Solving",
          "Communication Skills", "HR Interview Questions"
        ]
      }
    ]
  },

  accenture: {
    name: "Accenture",
    description: "Develop cognitive ability, technical knowledge and communication.",
    rounds: [
      {
        title: "Aptitude Preparation",
        topics: [
          "Numerical Reasoning", "Logical Reasoning", "Abstract Reasoning",
          "Data Interpretation", "Percentage Problems", "Probability",
          "Verbal Ability", "Reading Comprehension", "Analytical Thinking"
        ]
      },
      {
        title: "Technical Preparation",
        topics: [
          "Programming Fundamentals", "C Programming", "Java Programming",
          "Python Programming", "OOP Concepts", "DBMS", "SQL",
          "Cloud Computing Basics", "Computer Networks"
        ]
      },
      {
        title: "Coding Preparation",
        topics: [
          "Number-Based Programs", "Palindrome Checking", "Prime Number",
          "Array Manipulation", "String Manipulation", "Frequency Counting",
          "Searching Algorithms", "Sorting Algorithms"
        ]
      },
      {
        title: "Interview Preparation",
        topics: [
          "Self Introduction", "Explain Your Projects",
          "Technical Fundamentals", "Programming Questions",
          "SQL and DBMS Questions", "Situational Questions",
          "Communication Skills", "HR Interview Questions",
          "Why Do You Want to Join Accenture?"
        ]
      }
    ]
  }

};

// ==========================================
// Topic Progress Tracking
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

  const companyCards = document.querySelectorAll(".company-card");
  const roadmapPanel = document.getElementById("companyRoadmapPanel");
  const companyName = document.getElementById("selectedCompanyName");
  const companyDescription = document.getElementById("selectedCompanyDescription");
  const companyRounds = document.getElementById("companyRounds");
  const changeCompanyBtn = document.getElementById("changeCompanyBtn");

  const STORAGE_KEY = "placeready_company_progress";

  if (!roadmapPanel || !companyName || !companyDescription || !companyRounds) {
    console.error("Company roadmap HTML elements are missing.");
    return;
  }

  // Read saved progress
  function getSavedProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (error) {
      console.error("Could not read saved progress:", error);
      return {};
    }
  }

  // Save progress
  function saveProgress(progress) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      console.error("Could not save progress:", error);
    }
  }

  // Calculate company progress
  function updateProgress(companyId) {

    const company = companyRoadmaps[companyId];
    const progress = getSavedProgress();
    const completedTopics = progress[companyId] || [];

    const totalTopics = company.rounds.reduce(
      (total, round) => total + round.topics.length, 0
    );

    const completedCount = completedTopics.length;

    const percentage = totalTopics === 0
      ? 0
      : Math.round((completedCount / totalTopics) * 100);

    const progressText = document.getElementById("companyProgressText");
    const progressBar = document.getElementById("companyProgressBar");

    if (progressText) {
      progressText.textContent =
        `${completedCount} of ${totalTopics} topics completed (${percentage}%)`;
    }

    if (progressBar) {
      progressBar.style.width = `${percentage}%`;
    }
  }

  // Display selected company roadmap
  function displayCompanyRoadmap(companyId) {

    const company = companyRoadmaps[companyId];

    if (!company) return;

    companyName.textContent = company.name;
    companyDescription.textContent = company.description;
    companyRounds.replaceChildren();

    const savedProgress = getSavedProgress();
    const completedTopics = savedProgress[companyId] || [];

    // Add progress display
    const progressContainer = document.createElement("div");
    progressContainer.className = "company-progress-container";

    const progressText = document.createElement("p");
    progressText.id = "companyProgressText";
    progressText.className = "company-progress-text";

    const progressTrack = document.createElement("div");
    progressTrack.className = "company-progress-track";

    const progressBar = document.createElement("div");
    progressBar.id = "companyProgressBar";
    progressBar.className = "company-progress-bar";

    progressTrack.appendChild(progressBar);
    progressContainer.appendChild(progressText);
    progressContainer.appendChild(progressTrack);

    companyRounds.appendChild(progressContainer);

    // Display preparation rounds
    company.rounds.forEach((round, roundIndex) => {

      const roundCard = document.createElement("div");
      roundCard.className = "company-round";

      const heading = document.createElement("h3");
      heading.textContent = `${roundIndex + 1}. ${round.title}`;

      const topicList = document.createElement("ul");
      topicList.className = "company-topic-list";

      round.topics.forEach((topic, topicIndex) => {

        const listItem = document.createElement("li");
        listItem.className = "company-topic-item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "company-topic-checkbox";

        const topicId = `${roundIndex}-${topicIndex}`;
        checkbox.checked = completedTopics.includes(topicId);

        const label = document.createElement("label");
        label.textContent = topic;
        label.className = "company-topic-label";

        if (checkbox.checked) {
          label.classList.add("completed");
        }

        checkbox.addEventListener("change", () => {

          const progress = getSavedProgress();
          const companyProgress = progress[companyId] || [];

          if (checkbox.checked) {
            if (!companyProgress.includes(topicId)) {
              companyProgress.push(topicId);
            }
            label.classList.add("completed");
          } else {
            const index = companyProgress.indexOf(topicId);
            if (index !== -1) {
              companyProgress.splice(index, 1);
            }
            label.classList.remove("completed");
          }

          progress[companyId] = companyProgress;
          saveProgress(progress);

          updateProgress(companyId);

        });

        listItem.appendChild(checkbox);
        listItem.appendChild(label);
        topicList.appendChild(listItem);

      });

      roundCard.appendChild(heading);
      roundCard.appendChild(topicList);
      companyRounds.appendChild(roundCard);

    });

    updateProgress(companyId);

    roadmapPanel.hidden = false;

    roadmapPanel.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  }

  // Company card click events
  companyCards.forEach(card => {
    card.addEventListener("click", () => {
      displayCompanyRoadmap(card.dataset.company);
    });
  });

  // Change company
  if (changeCompanyBtn) {
    changeCompanyBtn.addEventListener("click", () => {
      roadmapPanel.hidden = true;

      document.getElementById("companySelection")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  }

});
