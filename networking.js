// Back button functionality
document.getElementById('backButton').addEventListener('click', () => {
  window.location.href = 'index.html';
});

// Save profile link
function saveProfile(platform) {
  const input = document.getElementById(`${platform}Input`);
  const link = input.value.trim();

  if (link === "") {
    alert("Please enter your profile link before saving!");
    return;
  }

  localStorage.setItem(`${platform}Profile`, link);
  alert(`${platform.charAt(0).toUpperCase() + platform.slice(1)} profile link saved!`);
}

// Open official website (always opens official site)
function openOfficialSite(platform) {
  let url = "";

  switch (platform) {
    case "github":
      url = "https://github.com/";
      break;
    case "linkedin":
      url = "https://www.linkedin.com/";
      break;
    case "xing":
      url = "https://www.xing.com/";
      break;
    default:
      alert("Unknown platform!");
      return;
  }

  window.open(url, "_blank");
}

// Auto-load saved profile links when page loads
window.addEventListener('load', () => {
  const platforms = ['github', 'linkedin', 'xing'];

  platforms.forEach(platform => {
    const savedLink = localStorage.getItem(`${platform}Profile`);
    if (savedLink) {
      const input = document.getElementById(`${platform}Input`);
      if (input) {
        input.value = savedLink;
      }
    }
  });
});
