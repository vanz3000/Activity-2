// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function () {
  // Theme Toggle Button
  // Create and insert the button after nav
  const nav = document.querySelector('header nav');
  const themeBtn = document.createElement('button');
  themeBtn.id = 'theme-toggle-btn';
  themeBtn.style.padding = '8px 18px';
  themeBtn.style.borderRadius = '4px';
  themeBtn.style.border = '2px solid #222';
  themeBtn.style.background = '#fff';
  themeBtn.style.cursor = 'pointer';
  themeBtn.style.margin = '12px auto';
  themeBtn.style.display = 'block';
  nav.parentNode.insertBefore(themeBtn, nav.nextSibling);

  // Editable About Section
  // Find the About section and paragraph
  const aboutSection = document.querySelector('.about-section');
  const aboutText = aboutSection.querySelector('p');

  // Create and insert the Edit button
  const editBtn = document.createElement('button');
  editBtn.id = 'edit-about-btn';
  editBtn.textContent = '✏️ Edit';
  editBtn.style.marginLeft = '16px';
  editBtn.style.padding = '6px 14px';
  editBtn.style.borderRadius = '4px';
  editBtn.style.border = '2px solid #222';
  editBtn.style.background = '#fff';
  editBtn.style.cursor = 'pointer';

  // Wrap paragraph and button in a flex container (only if not already wrapped)
  if (!aboutText.parentElement.classList.contains('about-flex')) {
    const flexDiv = document.createElement('div');
    flexDiv.className = 'about-flex';
    flexDiv.style.display = 'flex';
    flexDiv.style.justifyContent = 'space-between';
    flexDiv.style.alignItems = 'center';
    aboutSection.insertBefore(flexDiv, aboutText);
    flexDiv.appendChild(aboutText);
    flexDiv.appendChild(editBtn);
  }

  // Always get the correct aboutText element
  const currentAboutText = aboutSection.querySelector('p');

  // Load saved about text
  const savedAbout = localStorage.getItem('aboutText');
  if (savedAbout) {
    currentAboutText.textContent = savedAbout;
  }

  // Helper to set button text/icon and styles
  function updateThemeBtn() {
    if (document.body.classList.contains('dark-theme')) {
      themeBtn.textContent = '☀️ Light Mode';
      themeBtn.style.background = '#222';
      themeBtn.style.color = '#f5f5f5';
      themeBtn.style.border = '2px solid #f5f5f5';
    } else {
      themeBtn.textContent = '🌙 Dark Mode';
      themeBtn.style.background = '#fff';
      themeBtn.style.color = '#222';
      themeBtn.style.border = '2px solid #222';
    }
  }

  function updateEditBtn(editing) {
    if (document.body.classList.contains('dark-theme')) {
      editBtn.style.background = '#222';
      editBtn.style.color = '#f5f5f5';
      editBtn.style.border = '2px solid #f5f5f5';
    } else {
      editBtn.style.background = '#fff';
      editBtn.style.color = '#222';
      editBtn.style.border = '2px solid #222';
    }
    editBtn.textContent = editing ? '💾 Save' : '✏️ Edit';
  }

  // Apply saved theme on load
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
  }
  updateThemeBtn();
  updateEditBtn(false);

  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeBtn();
    updateEditBtn(editing);

    // Dynamically update About section edit style if in edit mode
    if (editing) {
      if (isDark) {
        currentAboutText.style.background = "#222";
        currentAboutText.style.color = "#f5f5f5";
        currentAboutText.style.border = "1px dashed #f5f5f5";
      } else {
        currentAboutText.style.background = "#ffffe0";
        currentAboutText.style.color = "#222";
        currentAboutText.style.border = "1px dashed #888";
      }
      currentAboutText.style.padding = "6px";
    }
  });

  let editing = false;
  editBtn.addEventListener('click', () => {
    editing = !editing;
    if (editing) {
      currentAboutText.contentEditable = "true";
      currentAboutText.focus();
      if (document.body.classList.contains('dark-theme')) {
        currentAboutText.style.background = "#222";
        currentAboutText.style.color = "#f5f5f5";
        currentAboutText.style.border = "1px dashed #f5f5f5";
      } else {
        currentAboutText.style.background = "#ffffe0";
        currentAboutText.style.color = "#222";
        currentAboutText.style.border = "1px dashed #888";
      }
      currentAboutText.style.padding = "6px";
    } else {
      currentAboutText.contentEditable = "false";
      currentAboutText.style.background = "";
      currentAboutText.style.color = "";
      currentAboutText.style.border = "";
      currentAboutText.style.padding = "";
      // Save edited text to localStorage
      localStorage.setItem('aboutText', currentAboutText.textContent);
    }
    updateEditBtn(editing);
  });
});