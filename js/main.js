// ももパーク トップページ用スクリプト
(function () {
  'use strict';

  // ---------- ぷっくり文字：白フチ用に文字をコピー ----------
  document.querySelectorAll('.puffy').forEach(function (el) {
    el.setAttribute('data-text', el.textContent);
  });

  // ---------- スマホメニューの開閉 ----------
  const menuButton = document.getElementById('menuButton');
  const mobileMenu = document.getElementById('mobileMenu');

  function setMenu(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    mobileMenu.classList.toggle('hidden', !open);
  }

  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', function () {
      setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
    });
    // メニュー内のリンクを押したら閉じる
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  // ---------- スクロールでふわっと表示 ----------
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealItems.forEach(function (el) { observer.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // ---------- スマホ用「見学・ご相談」固定ボタン ----------
  const floatingCta = document.getElementById('floatingCta');
  const contact = document.getElementById('contact');
  function updateFloatingCta() {
    if (!floatingCta) return;
    const pastHero = window.scrollY > 500;
    const nearContact = contact && contact.getBoundingClientRect().top < window.innerHeight;
    floatingCta.classList.toggle('is-shown', pastHero && !nearContact);
  }
  window.addEventListener('scroll', updateFloatingCta, { passive: true });
  updateFloatingCta();

  // ---------- 著作権表示の年 ----------
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
