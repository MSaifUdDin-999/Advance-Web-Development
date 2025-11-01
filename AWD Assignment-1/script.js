// Tailwind config (kept here to keep HTML cleaner)
tailwind.config = { darkMode: 'class' };

// ---------------- Skills Section ----------------
const skills = [
  { name: 'HTML5', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS3', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'C++', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
];

document.addEventListener('DOMContentLoaded', () => {
  const skillsGrid = document.querySelector('#skills .grid');
  if (skillsGrid) {
    skills.forEach(skill => {
      const div = document.createElement('div');
      div.className =
        'bg-blue-50 dark:bg-gray-700 text-blue-800 dark:text-blue-100 rounded-xl shadow-lg p-6 flex flex-col items-center justify-center transform hover:scale-105 transition duration-300 ease-in-out hover:shadow-xl';
      div.innerHTML = `
        <div class="w-16 h-16 mb-4 rounded-full border-2 border-blue-500 dark:border-white flex items-center justify-center bg-blue-100 dark:bg-gray-600">
          <img src="${skill.logo}" alt="${skill.name}" class="w-10 h-10" />
        </div>
        <p class="text-lg font-semibold">${skill.name}</p>
      `;
      skillsGrid.appendChild(div);
    });
  }

  // ---------------- Projects Section ----------------
  const projects = [
    {
      name: "TO-DO's List",
      desc: "In TO-DO's list, you can check, add, tick, del etc, your daily life tasks for a disciplined & puntual life",
      img: 'data:image/png;base64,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'
    },
    {
      name: 'Password Manager',
      desc: "In Password Manager, your passwords of all accounts are safely secured without any data loss",
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkTSetUv1LrjAAEIIav7GbOgKYAo9RVwNGUw&s'
    },
    {
      name: 'Fragrance Store',
      desc: "In Fragrance Store, all kinds of Aroma, Perfumes & Scents are made & sold",
      img: 'data:image/png;base64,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'
    }
  ];

  const projectsGrid = document.getElementById('projects-grid');
  if (projectsGrid) {
    projects.forEach(p => {
      const div = document.createElement('div');
      div.className = 'bg-gradient-to-r from-blue-100 to-blue-300 dark:from-gray-600 dark:to-gray-700 shadow rounded p-4 hover:scale-105 transition-transform duration-300 cursor-pointer overflow-hidden';

      div.innerHTML = `
        <div class="overflow-hidden rounded">
          <img src="${p.img}" alt="${p.name}" class="w-full h-40 bg-blue-400 dark:bg-gray-800 object-contain transition-transform duration-300 ease-in-out transform hover:scale-110 hover:opacity-90" />
        </div>
        <h3 class="font-extrabold mt-4 mb-2">${p.name}</h3>
        <i>${p.desc}</i>
      `;
      projectsGrid.appendChild(div);
    });
  }

  // ---------------- Theme Toggle ----------------
  const toggle = document.getElementById('theme-toggle');
  const html = document.documentElement;

  if (toggle) {
    toggle.addEventListener('click', () => {
      html.classList.toggle('dark');
      toggle.textContent = html.classList.contains('dark') ? '☀️' : '🌙';
      localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
    });

    // Apply saved theme on load
    if (localStorage.getItem('theme') === 'dark') {
      html.classList.add('dark');
      toggle.textContent = '☀️';
    }
  }
});
