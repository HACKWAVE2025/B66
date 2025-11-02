// ------------------------------
// SkillBridge | Idea Pitching JS
// ------------------------------

document.addEventListener("DOMContentLoaded", () => {
  const ideaForm = document.getElementById("ideaForm");
  const ideaList = document.getElementById("ideaList");
  const viewIdeasBtn = document.getElementById("viewIdeasBtn");

  // Load saved ideas from localStorage
  const savedIdeas = JSON.parse(localStorage.getItem("submittedIdeas")) || [];

  // Function to display ideas
  function displayIdeas() {
    ideaList.innerHTML = "";
    if (savedIdeas.length === 0) {
      ideaList.innerHTML = `<p style="color:#023e8a; font-weight:500;">No ideas submitted yet.</p>`;
      return;
    }

    savedIdeas.forEach((idea, index) => {
      const ideaCard = document.createElement("div");
      ideaCard.classList.add("idea-card");
      ideaCard.innerHTML = `
        <h3>${idea.title}</h3>
        <p><strong>Category:</strong> ${idea.category}</p>
        <p>${idea.description}</p>
      `;
      ideaList.appendChild(ideaCard);
    });
  }

  // Handle form submission
  ideaForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value.trim();
    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value.trim();

    if (!title || !category || !description) {
      alert("Please fill out all required fields!");
      return;
    }

    const newIdea = {
      title,
      category,
      description,
      date: new Date().toLocaleDateString(),
    };

    savedIdeas.push(newIdea);
    localStorage.setItem("submittedIdeas", JSON.stringify(savedIdeas));

    alert("✅ Idea submitted successfully!");
    ideaForm.reset();
  });

  // View Ideas (for companies)
  viewIdeasBtn.addEventListener("click", () => {
    ideaList.classList.toggle("hidden");
    if (!ideaList.classList.contains("hidden")) {
      displayIdeas();
      viewIdeasBtn.textContent = "Hide Submitted Ideas";
    } else {
      viewIdeasBtn.textContent = "View Submitted Ideas (For Companies)";
    }
  });
});
