const milestones = {
  proposal: {
    title: "Project Proposal",
    date: "September 10, 2025",
    marks: "Good range",
    description:
      "Initial concept validation, problem definition, scope, literature baseline, and proposed architecture. Proposal and PP1 were presented in a combined flow."
  },
  pp1: {
    title: "Progress Presentation 1",
    date: "January 5, 2026, 1:00 PM - 1:40 PM",
    marks: "Good range",
    description:
      "Demonstrated early module implementation, dataset readiness, and baseline model results."
  },
  pp2: {
    title: "Progress Presentation 2",
    date: "March 9, 2026, 1:00 PM - 1:40 PM",
    marks: "Not published yet",
    description:
      "Reported integration progress, intermediate testing outcomes, and improvements after panel feedback."
  },
  final: {
    title: "Final Assessment",
    date: "August 2025 (Project final report period)",
    marks: "Final submission completed",
    description:
      "Final integrated system demonstration with complete documentation and production-readiness discussion."
  },
  viva: {
    title: "Viva",
    date: "After final assessment",
    marks: "Good range",
    description:
      "Individual defense of component design decisions, results, limitations, and future improvements."
  }
};

const milestoneSelect = document.getElementById("milestoneSelect");
const milestoneCard = document.getElementById("milestoneCard");

function renderMilestone(key) {
  const item = milestones[key];
  milestoneCard.classList.remove("in-view");
  milestoneCard.innerHTML = `
    <h3>${item.title}</h3>
    <p><strong>Date:</strong> ${item.date}</p>
    <p><strong>Marks Allocated:</strong> ${item.marks}</p>
    <p>${item.description}</p>
  `;

  requestAnimationFrame(() => {
    milestoneCard.classList.add("in-view");
  });
}

if (milestoneSelect && milestoneCard) {
  renderMilestone(milestoneSelect.value);
  milestoneSelect.addEventListener("change", (event) => {
    renderMilestone(event.target.value);
  });
}

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });
}

const animatedNodes = document.querySelectorAll(
  ".section, .card, .table-wrap, .slide-list li"
);

animatedNodes.forEach((node, index) => {
  node.classList.add("reveal");
  node.style.transitionDelay = `${Math.min(index * 35, 280)}ms`;
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  animatedNodes.forEach((node) => revealObserver.observe(node));
}

const backToTopLink = document.querySelector('a[href="#top"]');

if (backToTopLink) {
  backToTopLink.addEventListener("click", (event) => {
    event.preventDefault();
    const topAnchor = document.getElementById("top");

    if (topAnchor) {
      topAnchor.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
}
