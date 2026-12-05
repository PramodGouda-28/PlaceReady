
// ==========================================
// PlaceReady - Daily Coding Practice
// ==========================================

// Coding Question Database

const codingQuestions = [

  // ========================================
  // JAVA QUESTIONS
  // ========================================

  {
    id: "java01",
    title: "Even or Odd Number",
    language: "Java",
    difficulty: "Easy",
    description: "Write a Java program to check whether a given number is even or odd.",
    input: "7",
    output: "Odd"
  },
  {
    id: "java02",
    title: "Palindrome Number",
    language: "Java",
    difficulty: "Easy",
    description: "Check whether a given number reads the same forward and backward.",
    input: "121",
    output: "Palindrome"
  },
  {
    id: "java03",
    title: "Find Largest Element",
    language: "Java",
    difficulty: "Medium",
    description: "Find the largest element in an integer array.",
    input: "10 25 8 40 15",
    output: "40"
  },
  {
    id: "java04",
    title: "Reverse a String",
    language: "Java",
    difficulty: "Medium",
    description: "Write a program to reverse a given string.",
    input: "hello",
    output: "olleh"
  },
  {
    id: "java05",
    title: "Second Largest Element",
    language: "Java",
    difficulty: "Hard",
    description: "Find the second largest distinct element in an array.",
    input: "10 20 40 30",
    output: "30"
  },

  // ========================================
  // PYTHON QUESTIONS
  // ========================================

  {
    id: "python01",
    title: "Factorial of a Number",
    language: "Python",
    difficulty: "Easy",
    description: "Calculate the factorial of a given positive integer.",
    input: "5",
    output: "120"
  },
  {
    id: "python02",
    title: "Prime Number",
    language: "Python",
    difficulty: "Easy",
    description: "Check whether a given number is prime.",
    input: "7",
    output: "Prime"
  },
  {
    id: "python03",
    title: "Count Vowels",
    language: "Python",
    difficulty: "Medium",
    description: "Count the number of vowels in a given string.",
    input: "education",
    output: "5"
  },
  {
    id: "python04",
    title: "Remove Duplicates",
    language: "Python",
    difficulty: "Medium",
    description: "Remove duplicate elements from a list.",
    input: "1 2 2 3 4 4 5",
    output: "1 2 3 4 5"
  },
  {
    id: "python05",
    title: "Binary Search",
    language: "Python",
    difficulty: "Hard",
    description: "Implement binary search to find a target element in a sorted array.",
    input: "Array: 1 3 5 7 9, Target: 7",
    output: "Element found at index 3"
  },

  // ========================================
  // C PROGRAMMING QUESTIONS
  // ========================================

  {
    id: "c01",
    title: "Sum of Two Numbers",
    language: "C",
    difficulty: "Easy",
    description: "Write a C program to calculate the sum of two integers.",
    input: "10 20",
    output: "30"
  },
  {
    id: "c02",
    title: "Reverse a Number",
    language: "C",
    difficulty: "Easy",
    description: "Reverse the digits of a given integer.",
    input: "1234",
    output: "4321"
  },
  {
    id: "c03",
    title: "Fibonacci Series",
    language: "C",
    difficulty: "Medium",
    description: "Generate the first N terms of the Fibonacci series.",
    input: "6",
    output: "0 1 1 2 3 5"
  },
  {
    id: "c04",
    title: "Array Sorting",
    language: "C",
    difficulty: "Medium",
    description: "Sort an integer array in ascending order.",
    input: "5 2 8 1 3",
    output: "1 2 3 5 8"
  },
  {
    id: "c05",
    title: "Matrix Addition",
    language: "C",
    difficulty: "Hard",
    description: "Add two matrices of the same dimensions.",
    input: "Matrix A: 1 2 / 3 4; Matrix B: 5 6 / 7 8",
    output: "6 8 / 10 12"
  }

];



// ==========================================
// HINTS AND SAMPLE SOLUTIONS
// ==========================================

const codingHelp = {

  java01: {
    hint: "Use the modulus operator (%) to check whether the remainder is zero.",
    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();

        if (n % 2 == 0) {
            System.out.println("Even");
        } else {
            System.out.println("Odd");
        }
    }
}`
  },

  java02: {
    hint: "Reverse the number using the remainder (%) and division (/) operators, then compare it with the original.",
    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int original = n;
        int reverse = 0;

        while (n > 0) {
            int digit = n % 10;
            reverse = reverse * 10 + digit;
            n = n / 10;
        }

        if (original == reverse) {
            System.out.println("Palindrome");
        } else {
            System.out.println("Not Palindrome");
        }
    }
}`
  },

  java03: {
    hint: "Assume the first array element is the largest. Compare every remaining element with it.",
    solution: `public class Main {
    public static void main(String[] args) {
        int[] arr = {10, 25, 8, 40, 15};
        int largest = arr[0];

        for (int i = 1; i < arr.length; i++) {
            if (arr[i] > largest) {
                largest = arr[i];
            }
        }

        System.out.println(largest);
    }
}`
  },

  java04: {
    hint: "Visit the string characters from the last index to the first index.",
    solution: `public class Main {
    public static void main(String[] args) {
        String str = "hello";
        String reverse = "";

        for (int i = str.length() - 1; i >= 0; i--) {
            reverse += str.charAt(i);
        }

        System.out.println(reverse);
    }
}`
  },

  java05: {
    hint: "Maintain two variables: largest and secondLargest. Update both while traversing the array.",
    solution: `public class Main {
    public static void main(String[] args) {
        int[] arr = {10, 20, 40, 30};

        int largest = Integer.MIN_VALUE;
        int second = Integer.MIN_VALUE;

        for (int num : arr) {
            if (num > largest) {
                second = largest;
                largest = num;
            } else if (num > second && num != largest) {
                second = num;
            }
        }

        if (second == Integer.MIN_VALUE) {
            System.out.println("No second largest element");
        } else {
            System.out.println(second);
        }
    }
}`
  },

  python01: {
    hint: "Factorial means multiplying all positive integers from 1 up to the given number.",
    solution: `n = int(input())
factorial = 1

for i in range(1, n + 1):
    factorial *= i

print(factorial)`
  },

  python02: {
    hint: "A prime number has exactly two factors: 1 and itself. Check divisors from 2 up to the square root.",
    solution: `n = int(input())

if n < 2:
    print("Not Prime")
else:
    is_prime = True

    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            is_prime = False
            break

    print("Prime" if is_prime else "Not Prime")`
  },

  python03: {
    hint: "Convert the string to lowercase and count characters that belong to a, e, i, o, u.",
    solution: `text = input().lower()
count = 0

for ch in text:
    if ch in "aeiou":
        count += 1

print(count)`
  },

  python04: {
    hint: "Use a new list and add an element only if it is not already present.",
    solution: `numbers = list(map(int, input().split()))
unique = []

for num in numbers:
    if num not in unique:
        unique.append(num)

print(*unique)`
  },

  python05: {
    hint: "Keep low and high indexes. Calculate the middle index and compare the middle value with the target.",
    solution: `arr = [1, 3, 5, 7, 9]
target = 7

low = 0
high = len(arr) - 1
found = -1

while low <= high:
    mid = (low + high) // 2

    if arr[mid] == target:
        found = mid
        break
    elif arr[mid] < target:
        low = mid + 1
    else:
        high = mid - 1

if found != -1:
    print("Element found at index", found)
else:
    print("Element not found")`
  },

  c01: {
    hint: "Read two integers using scanf(), add them and print the result.",
    solution: `#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b);

    printf("%d", a + b);

    return 0;
}`
  },

  c02: {
    hint: "Extract the last digit using % 10 and build the reversed number.",
    solution: `#include <stdio.h>

int main() {
    int n, reverse = 0;
    scanf("%d", &n);

    while (n > 0) {
        int digit = n % 10;
        reverse = reverse * 10 + digit;
        n = n / 10;
    }

    printf("%d", reverse);

    return 0;
}`
  },

  c03: {
    hint: "Start with 0 and 1. Each next term is the sum of the previous two terms.",
    solution: `#include <stdio.h>

int main() {
    int n;
    int a = 0, b = 1, next;

    scanf("%d", &n);

    for (int i = 0; i < n; i++) {
        printf("%d ", a);
        next = a + b;
        a = b;
        b = next;
    }

    return 0;
}`
  },

  c04: {
    hint: "Use nested loops to compare adjacent elements and swap them when they are in the wrong order.",
    solution: `#include <stdio.h>

int main() {
    int arr[] = {5, 2, 8, 1, 3};
    int n = 5;

    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }

    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }

    return 0;
}`
  },

  c05: {
    hint: "Use two nested loops. Add the corresponding elements of Matrix A and Matrix B into a result matrix.",
    solution: `#include <stdio.h>

int main() {
    int a[2][2] = {{1, 2}, {3, 4}};
    int b[2][2] = {{5, 6}, {7, 8}};
    int sum[2][2];

    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            sum[i][j] = a[i][j] + b[i][j];
            printf("%d ", sum[i][j]);
        }
        printf("\\n");
    }

    return 0;
}`
  }

};

// ==========================================
// DOM ELEMENTS
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

  const languageSelect = document.getElementById("codingLanguage");
  const difficultySelect = document.getElementById("codingDifficulty");
  const searchInput = document.getElementById("codingSearch");

  const questionList = document.getElementById("codingQuestionList");
  const questionCount = document.getElementById("codingQuestionCount");
  const emptyMessage = document.getElementById("codingEmptyMessage");

  const questionPanel = document.getElementById("codingQuestionPanel");
  const selectedTitle = document.getElementById("selectedQuestionTitle");
  const selectedDifficulty = document.getElementById("selectedQuestionDifficulty");
  const selectedDescription = document.getElementById("selectedQuestionDescription");

  const sampleInput = document.getElementById("codingSampleInput");
  const sampleOutput = document.getElementById("codingSampleOutput");
  const answerArea = document.getElementById("codingAnswer");

  const clearCodeBtn = document.getElementById("clearCodeBtn");
  const completedBtn = document.getElementById("markCompletedBtn");
  const feedback = document.getElementById("codingFeedback");

  const totalElement = document.getElementById("totalQuestions");
  const completedElement = document.getElementById("completedQuestions");
  const remainingElement = document.getElementById("remainingQuestions");
  const percentageElement = document.getElementById("completionPercentage");
  const progressFill = document.getElementById("codingProgressFill");

  const showHintBtn = document.getElementById("showHintBtn");
const hintPanel = document.getElementById("codingHint");
const hintText = document.getElementById("codingHintText");

const showSolutionBtn = document.getElementById("showSolutionBtn");
const solutionPanel = document.getElementById("codingSolution");
const solutionCode = document.getElementById("codingSolutionCode");

  // ========================================
  // LOCAL STORAGE
  // ========================================

  const STORAGE_KEY = "placeready_coding_completed";

  function readCompletedQuestions() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      console.error("Unable to read coding progress:", error);
      return [];
    }
  }

  function saveCompletedQuestions(completed) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    } catch (error) {
      console.error("Unable to save coding progress:", error);
      feedback.textContent = "Unable to save progress in this browser.";
    }
  }

  let completedQuestions = readCompletedQuestions();
  let selectedQuestion = null;

  // ========================================
  // UPDATE PROGRESS
  // ========================================

  function updateProgress() {

    const total = codingQuestions.length;

    const completed = codingQuestions.filter(question =>
      completedQuestions.includes(question.id)
    ).length;

    const remaining = total - completed;

    const percentage = total === 0
      ? 0
      : Math.round((completed / total) * 100);

    totalElement.textContent = total;
    completedElement.textContent = completed;
    remainingElement.textContent = remaining;
    percentageElement.textContent = percentage + "%";

    progressFill.style.width = percentage + "%";
  }


  // ========================================
  // DISPLAY QUESTIONS
  // ========================================

  function displayQuestions() {

    const selectedLanguage = languageSelect.value;
    const selectedDifficulty = difficultySelect.value;
    const searchText = searchInput.value.toLowerCase().trim();

    questionList.replaceChildren();

    const filteredQuestions = codingQuestions.filter(question => {

      const matchesLanguage =
        question.language === selectedLanguage;

      const matchesDifficulty =
        selectedDifficulty === "all" ||
        question.difficulty === selectedDifficulty;

      const matchesSearch =
        question.title.toLowerCase().includes(searchText) ||
        question.description.toLowerCase().includes(searchText);

      return matchesLanguage && matchesDifficulty && matchesSearch;

    });

    questionCount.textContent =
      `Showing ${filteredQuestions.length} of ${codingQuestions.length} questions`;

    emptyMessage.hidden = filteredQuestions.length !== 0;

    filteredQuestions.forEach(question => {

      const card = document.createElement("div");
      card.className = "coding-question-card";

      const heading = document.createElement("h3");
      heading.textContent = question.title;

      const description = document.createElement("p");
      description.textContent = question.description;

      const details = document.createElement("p");
      details.className = "muted";
      details.textContent =
        `${question.language} | ${question.difficulty}`;

      const status = document.createElement("span");

      const isCompleted =
        completedQuestions.includes(question.id);

      status.textContent = isCompleted
        ? "✓ Completed"
        : "Not Completed";

      status.className = isCompleted
        ? "coding-completed-status"
        : "coding-pending-status";

      const openButton = document.createElement("button");
      openButton.type = "button";
      openButton.className = "button button-secondary";
      openButton.textContent = "Solve Question";

      openButton.addEventListener("click", () => {
        openQuestion(question);
      });

      card.appendChild(heading);
      card.appendChild(description);
      card.appendChild(details);
      card.appendChild(status);
      card.appendChild(openButton);

      questionList.appendChild(card);

    });

  }


  // ========================================
  // OPEN SELECTED QUESTION
  // ========================================

  function openQuestion(question) {

    selectedQuestion = question;

    selectedTitle.textContent = question.title;
    selectedDifficulty.textContent = question.difficulty;
    selectedDescription.textContent = question.description;

    sampleInput.textContent = question.input;
    sampleOutput.textContent = question.output;
    // Load hint and sample solution
    const help = codingHelp[question.id];

    hintText.textContent = help ? help.hint : "No hint available.";
    solutionCode.textContent = help ? help.solution : "No sample solution available.";

    // Hide both sections when a new question is opened
    hintPanel.hidden = true;
    solutionPanel.hidden = true;

    showHintBtn.textContent = "Show Hint";
    showSolutionBtn.textContent = "Show Sample Solution";

    answerArea.value = "";

    feedback.textContent = "";

    const isCompleted =
      completedQuestions.includes(question.id);

    completedBtn.textContent = isCompleted
      ? "Completed ✓"
      : "Mark as Completed";

    completedBtn.disabled = isCompleted;

    questionPanel.hidden = false;

    questionPanel.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  }


  // ========================================
  // MARK QUESTION AS COMPLETED
  // ========================================

  completedBtn.addEventListener("click", () => {

    if (!selectedQuestion) {
      return;
    }

    if (completedQuestions.includes(selectedQuestion.id)) {
      return;
    }

    completedQuestions.push(selectedQuestion.id);

    saveCompletedQuestions(completedQuestions);

    updateProgress();

    displayQuestions();

    completedBtn.textContent = "Completed ✓";
    completedBtn.disabled = true;

    feedback.textContent =
      "Congratulations! Question marked as completed.";

  });


  // ========================================
  // CLEAR CODE
  // ========================================

  clearCodeBtn.addEventListener("click", () => {

    answerArea.value = "";

    feedback.textContent = "Code editor cleared.";

  });
 
  // ========================================
// HINT BUTTON
// ========================================

showHintBtn.addEventListener("click", () => {

    hintPanel.hidden = !hintPanel.hidden;

    showHintBtn.textContent = hintPanel.hidden
        ? "Show Hint"
        : "Hide Hint";

});


// ========================================
// SAMPLE SOLUTION BUTTON
// ========================================

showSolutionBtn.addEventListener("click", () => {

    solutionPanel.hidden = !solutionPanel.hidden;

    showSolutionBtn.textContent = solutionPanel.hidden
        ? "Show Sample Solution"
        : "Hide Sample Solution";

});

  // ========================================
  // FILTER EVENTS
  // ========================================

  languageSelect.addEventListener("change", displayQuestions);

  difficultySelect.addEventListener("change", displayQuestions);

  searchInput.addEventListener("input", displayQuestions);


  // ========================================
  // INITIALIZE PAGE
  // ========================================

  updateProgress();

  displayQuestions();

});
