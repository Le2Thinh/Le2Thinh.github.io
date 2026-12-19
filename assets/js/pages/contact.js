/* Page script: contact.html */
(function () {
  const data = window.SITE_DATA;

  document.addEventListener('DOMContentLoaded', () => {
    const emailDisplay = document.getElementById('contact-email-display');
    if (emailDisplay) emailDisplay.textContent = data.profile.email;

    const githubLink = document.getElementById('contact-github-link');
    if (githubLink) {
      githubLink.href = data.profile.githubUrl;
      githubLink.textContent = `github.com/${data.profile.githubHandle}`;
    }

    const githubBtn = document.getElementById('contact-github-btn');
    if (githubBtn) githubBtn.href = data.profile.githubUrl;

    const mailtoBtn = document.getElementById('contact-mailto-btn');
    if (mailtoBtn) mailtoBtn.href = `mailto:${data.profile.email}`;

    const copyBtn = document.getElementById('contact-copy-email');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        if (window.SiteUI) {
          window.SiteUI.copyText(data.profile.email, `Đã sao chép: ${data.profile.email}`);
        }
      });
    }

    if (window.SiteUI) {
      window.SiteUI.refreshIcons();
      window.SiteUI.observeReveals();
    }
  });
})();
