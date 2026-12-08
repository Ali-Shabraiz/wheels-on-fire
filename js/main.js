document.documentElement.style.setProperty('--bg', `url('../assets/site/home-hero-${Math.ceil(Math.random() * 4)}.png')`);

document.querySelectorAll("nav").forEach((nav) => {
    const menuButton = nav.querySelector(".nav-menu-toggle");
    const menuIcon = menuButton?.querySelector(".fa");
    const menu = nav.querySelector("#primary-navigation");

    if (!menuButton || !menu) {
        return;
    }

    const closeMenu = () => {
        nav.classList.remove("nav-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");

        if (menuIcon) {
            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");
        }
    };

    menuButton.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("nav-open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");

        if (menuIcon) {
            menuIcon.classList.toggle("fa-bars", !isOpen);
            menuIcon.classList.toggle("fa-xmark", isOpen);
        }
    });

    menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
            menuButton.focus();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });
});
function displayCarCards(data, base = '../') {
    var container = document.getElementById('cardContainer');
    if (!container) return;
    container.replaceChildren();

    if (!data.length) {
        container.innerHTML = '<p class="filter-empty">No cars match your filters.</p>';
        return;
    }

    data.forEach(car => {
        var cardItem = document.createElement('div');
        cardItem.classList.add('item');
        let str = ``;
        str += `
        <div class="imageContainer" id="imageContainer-${car.id}">
        <div class="img newImageBox">
        
                <img src="${base}assets/cars/${car.imgSrc}" alt="${car.imgAlt}" class="newImage" id="newImage">
            
        </div>
        <div class="img oldImageBox">
                <img src="${base}assets/cars/${car.imgSrc}" alt="${car.imgAlt}" class="oldImage" id="oldImage">
        </div>
             
             </div>
            <h3>${car.name}</h3>
            <div class="carDetails">
                <span class="fa fa-calendar"></span>
                ${car.yearMade}
                <span class="fa fa-gears"></span>
                ${car.transmission}
                <span class="fa fa-gas-pump"></span>
                ${car.fuelCapacity}L
                <span class="fa fa-gauge-high"></span>
                ${car.power}CC
            </div>
            <div class="colorBox">`
                var count = 0;
                (Array.isArray(car.color) ? car.color : []).forEach(clr => {
                    if(!count){
                        str += `<span class="active" data-clr="${clr.name}" style="--clr:${clr.code}" onclick="changeColorOfCar('${clr.img}',this,${car.id})"></span>`
                    } else
                        str += `<span data-clr="${clr.name}" style="--clr:${clr.code}" onclick="changeColorOfCar('${clr.img}',this,${car.id})"></span>`

                    count++;
                })

             
            str +=`</div>
            <div class="flex-box">
                <strong>${car.price.toLocaleString("en-US")}</strong>
                <button type="button" onclick="window.open('${base}cardetail/index.html?id=${car.id}')" class="fa fa-arrow-right" aria-label="View ${car.name}"></button>
            </div>
        `;
        cardItem.innerHTML = str;
        container.appendChild(cardItem);
    });
}
var base = (window.location.pathname.includes('/cardetail/') || document.body.classList.contains('inventoryPage'))
    ? '../'
    : './';
function changeColorOfCar(img,element, id) {
    let oldColor;
    const color = element.dataset.clr;
    const imagePath = `${base}assets/cars/${img}`;

    element.parentElement.querySelector('.active').classList.remove('active');
    element.classList.add('active')
    const width = (element.parentElement.parentElement.querySelector('.img').getBoundingClientRect().width);
    // element.parentElement.parentElement.querySelector(`#imageContainer-${id} .newImage`).classList.add('fixWitdth');
    element.parentElement.parentElement.querySelector(`#imageContainer-${id} .newImage`).style.width = width+'px';
    element.parentElement.parentElement.querySelector(`#imageContainer-${id} .oldImage`).style.width = width+'px';
    element.parentElement.parentElement.querySelector(`#imageContainer-${id} .oldImageBox`).classList.add('fixWitdth');
    element.parentElement.parentElement.querySelector(`#imageContainer-${id} .newImageBox`).classList.add('fixWitdth');
    // element.parentElement.parentElement.querySelector(`#imageContainer-${id} .oldImage`).style.setProperty('--w', `${width}px`);
    element.parentElement.parentElement.querySelector(`#imageContainer-${id} .oldImageBox`).style.setProperty('--w', `${width}px`);
    element.parentElement.parentElement.querySelector(`#imageContainer-${id} .newImageBox`).style.setProperty('--w', `${width}px`);
    document.querySelector(`#imageContainer-${id} .newImage`).src = imagePath;
    document.querySelector(`#imageContainer-${id}`).classList.add('animate');
    setTimeout(() => {
        document.querySelector(`#imageContainer-${id}`).classList.remove('animate');
        document.querySelector(`#imageContainer-${id} .oldImage`).src = imagePath;
        // element.parentElement.parentElement.querySelector(`#imageContainer-${id} .newImage`).style.width = '100%';
        // element.parentElement.parentElement.querySelector(`#imageContainer-${id} .oldImage`).style.width = '100%';
        element.parentElement.parentElement.querySelector(`#imageContainer-${id} .newImageBox`).classList.remove('fixWitdth');
        element.parentElement.parentElement.querySelector(`#imageContainer-${id} .oldImageBox`).classList.remove('fixWitdth');
        
        oldColor = color;
    }, 800);
}
function initInventoryFilters() {
    const form = document.getElementById('inventory-filters');
    const container = document.getElementById('cardContainer');
    if (!form || !container || typeof carsData === 'undefined') return;

    const applyFilters = () => {
        const formData = new FormData(form);
        const query = String(formData.get('search') || '').trim().toLowerCase();
        const minPrice = Number(formData.get('min-price')) || 0;
        const maxPriceValue = formData.get('max-price');
        const maxPrice = maxPriceValue ? Number(maxPriceValue) : Infinity;
        const makes = formData.getAll('make').map(value => value.toLowerCase());
        const transmissions = formData.getAll('transmission').map(value => value.toLowerCase());
        const fuels = formData.getAll('fuel').map(value => value.toLowerCase());

        const filteredCars = carsData.filter(car => {
            const searchable = `${car.make} ${car.name}`.toLowerCase();
            return (!query || searchable.includes(query))
                && car.price >= minPrice
                && car.price <= maxPrice
                && (!makes.length || makes.includes(String(car.make).toLowerCase()))
                && (!transmissions.length || transmissions.includes(String(car.transmission).toLowerCase()))
                && (!fuels.length || fuels.includes(String(car.fuel).toLowerCase()));
        });

        displayCarCards(filteredCars);
    };

    form.addEventListener('submit', event => {
        event.preventDefault();
        applyFilters();
    });

    form.addEventListener('input', applyFilters);
    form.addEventListener('change', applyFilters);
    form.addEventListener('reset', () => {
        window.requestAnimationFrame(() => applyFilters());
    });
}

function initCarDetail() {
    const hero = document.getElementById('car-detail-hero');
    const content = document.getElementById('car-detail-content');
    if (!hero || !content || typeof carsData === 'undefined') return;

    const carId = new URLSearchParams(window.location.search).get('id');
    const car = carsData.find(item => String(item.id) === carId);
    if (!car) {
        document.getElementById('car-not-found').hidden = false;
        return;
    }

    const setText = (id, value) => {
        document.getElementById(id).textContent = value;
    };
    const fuel = car.fuel.charAt(0).toUpperCase() + car.fuel.slice(1);
    const fuelCapacity = `${car.fuelCapacity} L`;
    const power = `${car.power.toLocaleString('en-US')} cc`;
    const price = `$${car.price.toLocaleString('en-US')}`;
    const colors = Array.isArray(car.color)
        ? car.color
        : (car.color ? [{ name: car.color, code: car.color }] : []);

    document.title = `${car.name} | Wheels on Fire`;
    setText('car-subtitle', `${car.yearMade} / ${car.make} / ${fuel}`);
    setText('car-name', car.name);
    setText('car-price', price);
    setText('overview-heading', car.name);
    setText('overview-copy', `${car.name} is a ${car.yearMade} ${car.make} vehicle. Review its specifications, fuel, and transmission details below.`);
    setText('stat-fuel', fuel);
    setText('stat-capacity', fuelCapacity);
    setText('stat-power', power);
    setText('stat-year', String(car.yearMade));
    setText('stat-transmission', car.transmission);
    setText('spec-make', car.make);
    setText('spec-model', car.name);
    setText('spec-year', String(car.yearMade));
    setText('spec-fuel', fuel);
    setText('spec-capacity', fuelCapacity);
    setText('spec-power', power);
    setText('spec-transmission', car.transmission);
    setText('spec-price', price);
    setText('spec-color', colors.map(color => color.name).join(', ') || 'Not specified');
    setText('summary-year', String(car.yearMade));
    setText('summary-fuel', fuel);
    setText('summary-transmission', car.transmission);
    setText('summary-power', power);

    const detailImageContainer = document.getElementById('imageContainer');
    detailImageContainer.id = `imageContainer-${car.id}`;

    const image = detailImageContainer.querySelector('.newImage');
    const oldImage = detailImageContainer.querySelector('.oldImage');
    image.src = `../assets/cars/${car.imgSrc}`;
    oldImage.src = image.src;
    image.alt = car.imgAlt || car.name;
    oldImage.alt = '';

    const colorContainer = document.getElementById('car-color-swatches');
    const colorBox = colorContainer.parentElement;
    colorContainer.style.display = 'flex';
    colorContainer.style.gap = '10px';
    colorBox.hidden = !colors.some(color => color.img);
    colors.forEach((color, index) => {
        if (!color.img) return;

        const swatch = document.createElement('span');
        swatch.className = index === 0 ? 'active' : '';
        swatch.dataset.clr = color.name;
        swatch.title = color.name;
        swatch.style.setProperty('--clr', color.code || color.name);
        swatch.onclick = () => changeColorOfCar(color.img, swatch, car.id);
        colorContainer.appendChild(swatch);
    });

    hero.hidden = false;
    content.hidden = false;
}

initCarDetail();
initInventoryFilters();
// document.querySelectorAll(".propertiesOfCars li").forEach((item) => {
//     item.addEventListener("click", () => {
//         item.parentElement.querySelectorAll("li").forEach((option) => option.classList.remove("active"));
//         item.classList.add("active");
//     });
// });

// document.querySelectorAll(".colorBox .circle").forEach((swatch) => {
//     swatch.addEventListener("click", () => {
//         swatch.parentElement.querySelectorAll(".circle").forEach((option) => option.classList.remove("active"));
//         swatch.classList.add("active");
//     });
// });