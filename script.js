/* script.js - Brenda Sue Goza Case Archive */
document.addEventListener('DOMContentLoaded', () => {
  // Elapsed time since December 7, 1975 (homepage only)
  var yearsEl = document.getElementById("el-years");
  if (yearsEl) {
    var start = new Date(1975, 11, 7);
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var years = today.getFullYear() - start.getFullYear();
    var months = today.getMonth() - start.getMonth();
    var days = today.getDate() - start.getDate();
    if (days < 0) {
      months -= 1;
      var prevMonthDays = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
      days += prevMonthDays;
    }
    if (months < 0) { years -= 1; months += 12; }
    yearsEl.textContent = years;
    var monthsEl = document.getElementById("el-months");
    var daysEl = document.getElementById("el-days");
    if (monthsEl) { monthsEl.textContent = months; }
    if (daysEl) { daysEl.textContent = days; }
  }

  // Mobile Menu Toggle
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // Back to Top Button
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTop.style.display = 'flex';
      } else {
        backToTop.style.display = 'none';
      }
    });
  }

  // Copy to Clipboard Functionality
  const copyBtns = document.querySelectorAll('.copy-btn');
  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      navigator.clipboard.writeText(textToCopy).then(() => {
        const originalText = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = originalText; }, 2000);
      });
    });
  });

  // Scroll Spy for Table of Contents (Case File only)
  const tocLinks = document.querySelectorAll('.toc a');
  const sections = document.querySelectorAll('.case-section');
  
  if (tocLinks.length > 0 && sections.length > 0) {
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 100)) {
          current = section.getAttribute('id');
        }
      });

      tocLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    });
  }
});
