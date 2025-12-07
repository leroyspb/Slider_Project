// Данные проектов для слайдера
const projects = [
    {
        id: 1,
        name: "ROSTOV-ON-DON, ADMIRAL",
        city: "Rostov-on-Don<br>LCD admiral",
        area: "81 m2",
        time: "3,5 months",
        cost: "Upon request",
        image: "img/Rostov-on-Don, Admiral.jpg"
    },
    {
        id: 2,
        name: "SOCHI THIEVES",
        city: "Sochi<br>Thieves",
        area: "105 m2",
        time: "4 months",
        cost: "Upon request",
        image: "img/Sochi Thieves.jpg"
    },
    {
        id: 3,
        name: "ROSTOV-ON-DON PATRIOTIC",
        city: "Rostov-on-Don<br>Patriotic",
        area: "93 m2",
        time: "3 months",
        cost: "Upon request",
        image: "img/RostovOnDonPatriotic.jpg"
    }
];

// Элементы DOM
const mainImage = document.getElementById('main-image');
const projectCity = document.getElementById('project-city');
const projectArea = document.getElementById('project-area');
const projectTime = document.getElementById('project-time');
const projectCost = document.getElementById('project-cost');
const projectsNavigation = document.getElementById('projects-navigation');
const dotsContainer = document.getElementById('dots-container');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let currentSlide = 0;

// Инициализация слайдера
function initSlider() {
    // Создаем точки навигации
    projects.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.setAttribute('data-index', index);
        dot.setAttribute('aria-label', `Перейти к слайду ${index + 1}`);
        dotsContainer.appendChild(dot);
    });

    // Обновляем информацию для первого слайда
    updateProjectInfo(0);
}

// Обновление информации о проекте
function updateProjectInfo(index) {
    const project = projects[index];
    
    // Обновляем изображение с плавным переходом
    mainImage.style.opacity = '0';
    setTimeout(() => {
        mainImage.src = project.image;
        mainImage.alt = project.name;
        mainImage.style.opacity = '1';
    }, 200);
    
    // Обновляем информацию
    projectCity.innerHTML = project.city;
    projectArea.textContent = project.area;
    projectTime.textContent = project.time;
    projectCost.textContent = project.cost;
    
    // Обновляем навигацию проектов
    const navItems = document.querySelectorAll('.project-nav-item');
    navItems.forEach((item, i) => {
        item.classList.toggle('active', i === index);
        item.setAttribute('aria-current', i === index ? 'true' : 'false');
    });
    
    // Обновляем точки
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

// Переход к слайду
function goToSlide(index) {
    if (index < 0) index = projects.length - 1;
    if (index >= projects.length) index = 0;
    
    currentSlide = index;
    updateProjectInfo(currentSlide);
}

// Следующий слайд
function nextSlide() {
    goToSlide(currentSlide + 1);
}

// Предыдущий слайд
function prevSlide() {
    goToSlide(currentSlide - 1);
}

// Обработчики событий для стрелок
prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

// Обработчики для названий проектов
projectsNavigation.addEventListener('click', (e) => {
    if (e.target.classList.contains('project-nav-item')) {
        const index = parseInt(e.target.getAttribute('data-index'));
        goToSlide(index);
    }
});

// Обработчик для точек
dotsContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('dot')) {
        const index = parseInt(e.target.getAttribute('data-index'));
        goToSlide(index);
    }
});

// Управление с клавиатуры
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === '1') goToSlide(0);
    if (e.key === '2') goToSlide(1);
    if (e.key === '3') goToSlide(2);
});

// Автопрокрутка (опционально)
let autoPlayInterval;
function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, 5000);
}

function stopAutoPlay() {
    clearInterval(autoPlayInterval);
}

// Останавливаем автопрокрутку при взаимодействии
mainImage.addEventListener('mouseenter', stopAutoPlay);
mainImage.addEventListener('mouseleave', startAutoPlay);
projectsNavigation.addEventListener('mouseenter', stopAutoPlay);
projectsNavigation.addEventListener('mouseleave', startAutoPlay);

// Инициализация при загрузке
window.addEventListener('DOMContentLoaded', () => {
    initSlider();
    startAutoPlay();
    
    // Добавляем доступность для навигации
    const navItems = document.querySelectorAll('.project-nav-item');
    navItems.forEach((item, index) => {
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'tab');
        item.setAttribute('aria-label', `Проект: ${projects[index].name}`);
    });
});