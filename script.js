// ── Typed Effect ──
const phrases = [
  'AI/ML Engineer in the making.',
  'Full Stack Developer.',
  'DSA Problem Solver.',
  'CS Undergrad · Builder · Thinker.'
];
let pi = 0, ci = 0, del = false;
const tel = document.getElementById('typed');

function tick() {
  const w = phrases[pi];
  if (!del) {
    tel.textContent = w.slice(0, ++ci);
    if (ci === w.length) {
      del = true;
      setTimeout(tick, 2000);
      return;
    }
  } else {
    tel.textContent = w.slice(0, --ci);
    if (ci === 0) {
      del = false;
      pi = (pi + 1) % phrases.length;
    }
  }
  setTimeout(tick, del ? 40 : 70);
}
tick();

// ── Counter Animation ──
function cnt(el, n) {
  let v = 0;
  const s = Math.ceil(n / 60);
  const t = setInterval(() => {
    v += s;
    if (v >= n) {
      v = n;
      clearInterval(t);
    }
    el.textContent = v;
  }, 20);
}
setTimeout(() => {
  document.querySelectorAll('[data-count]').forEach(e => cnt(e, +e.dataset.count));
}, 500);

// ── Progress Bar ──
const bar = document.getElementById('bar');
window.addEventListener('scroll', () => {
  bar.style.width = (scrollY / (document.body.scrollHeight - innerHeight) * 100) + '%';
}, { passive: true });

// ── Nav Scroll Effect ──
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('up', scrollY > 24);
}, { passive: true });

// ── Active Nav Link ──
document.querySelectorAll('section[id]').forEach(sec => {
  new IntersectionObserver(e => {
    if (e[0].isIntersecting) {
      document.querySelectorAll('.n-links a').forEach(a => a.classList.remove('on'));
      const l = document.querySelector(`.n-links a[href="#${sec.id}"]`);
      if (l) l.classList.add('on');
    }
  }, { threshold: 0.4 }).observe(sec);
});

// ── Scroll Reveal (individual) ──
const rvObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('in');
  });
}, { threshold: 0.1 });
document.querySelectorAll('.rv').forEach(el => rvObs.observe(el));

// ── Stagger Reveal ──
const stObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('in');
  });
}, { threshold: 0.15 });
document.querySelectorAll('.stagger').forEach(el => stObs.observe(el));

// ── Hamburger Menu ──
const hbg = document.getElementById('hbg');
const mob = document.getElementById('mob');
hbg.addEventListener('click', () => {
  hbg.classList.toggle('x');
  mob.classList.toggle('show');
});

function cm() {
  hbg.classList.remove('x');
  mob.classList.remove('show');
}

// ── Contact Form Submission ──
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const formSuccess = document.getElementById('form-success');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Loading state
    submitBtn.classList.add('loading');
    const btnText = submitBtn.querySelector('span');
    const originalText = btnText.textContent;
    btnText.textContent = 'Sending...';

    const formData = new FormData(contactForm);
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: json
      });

      const result = await response.json();

      if (response.status === 200) {
        // Success
        formSuccess.classList.add('show');
        contactForm.reset();
      } else {
        // API Error
        console.error(result);
        alert('Something went wrong. Please try again or email me directly.');
      }
    } catch (error) {
      // Network Error
      console.error(error);
      alert('Network error. Please check your connection and try again.');
    } finally {
      // Cleanup
      submitBtn.classList.remove('loading');
      btnText.textContent = originalText;
    }
  });
}

function resetForm() {
  formSuccess.classList.remove('show');
}
