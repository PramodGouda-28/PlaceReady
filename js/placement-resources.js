
// ==========================================
// PlaceReady - Placement Resources Library
// ==========================================

// Resource collection

const placementResources = [

  // COMPANY PREPARATION

  {
    title: "TCS Careers",
    category: "company",
    description: "Explore TCS career opportunities and recruitment information.",
    link: "https://www.tcs.com/careers"
  },
  {
    title: "Infosys Careers",
    category: "company",
    description: "Explore Infosys job opportunities and career information.",
    link: "https://www.infosys.com/careers/"
  },
  {
    title: "Wipro Careers",
    category: "company",
    description: "Explore Wipro recruitment and career opportunities.",
    link: "https://careers.wipro.com/"
  },
  {
    title: "Accenture Careers",
    category: "company",
    description: "Explore Accenture jobs, roles and career opportunities.",
    link: "https://www.accenture.com/in-en/careers"
  },

  // TECHNICAL PREPARATION

  {
    title: "Java Documentation",
    category: "technical",
    description: "Learn Java programming concepts using official documentation.",
    link: "https://dev.java/learn/"
  },
  {
    title: "Python Documentation",
    category: "technical",
    description: "Learn Python fundamentals, syntax and programming concepts.",
    link: "https://docs.python.org/3/tutorial/"
  },
  {
    title: "C Programming",
    category: "technical",
    description: "Study C programming concepts and language fundamentals.",
    link: "https://www.learn-c.org/"
  },
  {
    title: "SQLBolt",
    category: "technical",
    description: "Learn SQL through interactive lessons and exercises.",
    link: "https://sqlbolt.com/"
  },
  {
    title: "GeeksforGeeks",
    category: "technical",
    description: "Explore programming, DBMS, operating systems and interview topics.",
    link: "https://www.geeksforgeeks.org/"
  },

  // CODING PRACTICE

  {
    title: "HackerRank",
    category: "coding",
    description: "Practice coding challenges in Java, Python, C and SQL.",
    link: "https://www.hackerrank.com/"
  },
  {
    title: "LeetCode",
    category: "coding",
    description: "Improve problem-solving skills through coding challenges.",
    link: "https://leetcode.com/"
  },
  {
    title: "CodeChef",
    category: "coding",
    description: "Practice programming problems and improve coding skills.",
    link: "https://www.codechef.com/"
  },
  {
    title: "Programiz",
    category: "coding",
    description: "Learn programming with examples and coding exercises.",
    link: "https://www.programiz.com/"
  },

  // INTERVIEW PREPARATION

  {
    title: "InterviewBit",
    category: "interview",
    description: "Prepare for technical interviews with programming and interview topics.",
    link: "https://www.interviewbit.com/"
  },
  {
    title: "GeeksforGeeks Interview Preparation",
    category: "interview",
    description: "Explore technical interview questions and preparation guides.",
    link: "https://www.geeksforgeeks.org/interview-preparation/"
  },
  {
    title: "Indeed Interview Tips",
    category: "interview",
    description: "Learn interview preparation and communication techniques.",
    link: "https://www.indeed.com/career-advice/interviewing"
  },

  // LEARNING RESOURCES

  {
    title: "freeCodeCamp",
    category: "learning",
    description: "Learn programming and web development through free lessons.",
    link: "https://www.freecodecamp.org/"
  },
  {
    title: "MDN Web Docs",
    category: "learning",
    description: "Learn HTML, CSS and JavaScript using detailed documentation.",
    link: "https://developer.mozilla.org/"
  },
  {
    title: "NPTEL",
    category: "learning",
    description: "Access online courses and learning materials from Indian institutions.",
    link: "https://nptel.ac.in/"
  },
  {
    title: "SWAYAM",
    category: "learning",
    description: "Explore online courses and educational resources.",
    link: "https://swayam.gov.in/"
  }

];

// ==========================================
// Resource Search and Filter Functionality
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

  const resourceGrid = document.getElementById("resourceGrid");
  const resourceSearch = document.getElementById("resourceSearch");
  const resourceFilters = document.getElementById("resourceFilters");
  const resourceCount = document.getElementById("resourceCount");
  const emptyMessage = document.getElementById("resourceEmptyMessage");

  if (
    !resourceGrid ||
    !resourceSearch ||
    !resourceFilters ||
    !resourceCount ||
    !emptyMessage
  ) {
    console.error("Placement resource HTML elements are missing.");
    return;
  }

  let selectedCategory = "all";

  // Display resources
  function displayResources() {

    const searchText = resourceSearch.value.trim().toLowerCase();

    const filteredResources = placementResources.filter(resource => {

      const matchesCategory =
        selectedCategory === "all" ||
        resource.category === selectedCategory;

      const matchesSearch =
        resource.title.toLowerCase().includes(searchText) ||
        resource.description.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;

    });

    resourceGrid.replaceChildren();

    resourceCount.textContent =
      `Showing ${filteredResources.length} of ${placementResources.length} resources`;

    emptyMessage.hidden = filteredResources.length !== 0;

    filteredResources.forEach(resource => {

      const card = document.createElement("article");
      card.className = "resource-card";

      const category = document.createElement("span");
      category.className = "resource-category";
      category.textContent = resource.category;

      const title = document.createElement("h3");
      title.textContent = resource.title;

      const description = document.createElement("p");
      description.textContent = resource.description;

      const link = document.createElement("a");
      link.className = "resource-link";
      link.href = resource.link;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Explore Resource →";

      card.appendChild(category);
      card.appendChild(title);
      card.appendChild(description);
      card.appendChild(link);

      resourceGrid.appendChild(card);

    });

  }

  // Search resources
  resourceSearch.addEventListener("input", displayResources);

  // Filter resources by category
  resourceFilters.addEventListener("click", event => {

    const filterButton = event.target.closest(".resource-filter");

    if (!filterButton) return;

    selectedCategory = filterButton.dataset.filter;

    resourceFilters.querySelectorAll(".resource-filter").forEach(button => {
      button.classList.remove("active");
    });

    filterButton.classList.add("active");

    displayResources();

  });

  // Show all resources initially
  displayResources();

});
