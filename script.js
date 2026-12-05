// MOBILE NAVIGATION
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("show");
});

// Close mobile navigation after clicking
document.querySelectorAll("#nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("show");
  });
});

// PROJECT DETAILS
const projectDetails = {
  bizpulse: {
    title: "BIZPULSE AI",
    description: "BIZPULSE AI is an intelligent business analytics platform designed to transform raw business data into actionable insights using Artificial Intelligence and Data Analytics. The project focuses on simplifying business decision-making through data visualization, predictive insights, automated analysis, and AI-powered recommendations.It aims to help businesses understand performance, identify trends, monitor key metrics, and make smarter data-driven decisions.",
    tools: "Python, SQL, Analytics and Machine Learning"
  },

  swiggy: {
    title: "Swiggy Restaurant Analysis",
    description: "The project involved data cleaning, preprocessing, and analysis using SQL, Python, and Power BI. Created interactive dashboards to identify top-rated restaurants, popular cuisines, average restaurant costs, customer ratings, and city-wise restaurant distribution.",
    tools: "MySQL, SQL and Data Analysis"
  },

  uber: {
    title: "Hyderabad Uber Analytics",
    description: "Designed and developed an interactive Power BI dashboard to analyze Uber ride-booking data in Hyderabad. The project focuses on understanding ride demand, booking trends, revenue performance, customer behavior, and operational efficiency.Using Power BI, SQL, Excel, and DAX, I performed data cleaning, transformation, and visualization to uncover meaningful insights. The dashboard highlights key performance indicators, peak booking hours, ride distribution, cancellation patterns, payment methods, and customer preferences.",
    tools: "Power BI, Excel and DAX"
  },

  traffic: {
    title: "Smart Traffic Monitoring System",
    description: "An IoT-based traffic management system that adjusts traffic signal timing according to detected vehicle density.",
    tools: "Arduino Mega, IR Sensors and IoT"
  }
};

const modal = document.getElementById("projectModal");

document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => {
    const project = projectDetails[card.dataset.project];

    document.getElementById("modalTitle").textContent =
      project.title;

    document.getElementById("modalDescription").textContent =
      project.description;

    document.getElementById("modalTools").textContent =
      "Technologies: " + project.tools;

    modal.classList.add("show");
  });
});

// CLOSE PROJECT POPUP
document.getElementById("closeModal").addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", event => {
  if (event.target === modal) {
    modal.classList.remove("show");
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    modal.classList.remove("show");
  }
});

// CURRENT YEAR
document.getElementById("year").textContent =
  new Date().getFullYear();