const totalHeroImages = 12;
const RandomNumber = Math.ceil(Math.random() * totalHeroImages);
const heroImageUrl = "../assets/site/home-hero-"+RandomNumber+'.png';
const heroImageUrlMobile = "../assets/site/home-hero-mobile-"+RandomNumber+'.png';

document.documentElement.style.setProperty('--bg', `url("${heroImageUrl}")`);
document.documentElement.style.setProperty('--bgMobile', `url("${heroImageUrlMobile}")`);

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
        if (event.key === "Escape" && nav.classList.contains("nav-open") && !document.querySelector('dialog[open]')) {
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

function initNavigationSearch() {
    document.querySelectorAll('nav .nav-search-toggle').forEach(searchButton => {
        const nav = searchButton.closest('nav');
        const inventoryLink = nav && nav.querySelector('a[href*="inventory/index.html"]');
        if (!inventoryLink) return;

        const dialog = document.createElement('dialog');
        dialog.className = 'car-search-dialog';
        dialog.setAttribute('aria-labelledby', 'car-search-title');
        dialog.innerHTML = `
            <form>
                <div class="car-search-dialog-header">
                    <div>
                        <h2 id="car-search-title">Find your next car</h2>
                        <p>Search by make or model to explore our inventory.</p>
                    </div>
                    <button class="car-search-close" type="button" aria-label="Close search">&times;</button>
                </div>
                <label for="car-search-input">Make or model
                    <input id="car-search-input" type="search" name="search" placeholder="e.g. BMW, Toyota, or SUV" autocomplete="off">
                </label>
                <button class="car-search-submit" type="submit">Search inventory</button>
            </form>
        `;
        document.body.append(dialog);

        const searchForm = dialog.querySelector('form');
        const searchInput = dialog.querySelector('input');
        const closeButton = dialog.querySelector('.car-search-close');

        searchButton.addEventListener('click', () => {
            dialog.showModal();
            searchInput.focus();
        });
        closeButton.addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', event => {
            if (event.target === dialog) dialog.close();
        });
        searchForm.addEventListener('submit', event => {
            event.preventDefault();
            const inventoryUrl = new URL(inventoryLink.getAttribute('href'), window.location.href);
            const query = searchInput.value.trim();
            if (query) {
                inventoryUrl.searchParams.set('search', query);
            } else {
                inventoryUrl.searchParams.delete('search');
            }
            window.location.href = inventoryUrl.href;
        });
    });
}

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

                <img src="${base}assets/cars/${car.imgSrc}" alt="${car.imgAlt}" class="newImage">
            
        </div>
        <div class="img oldImageBox">
                <img src="${base}assets/cars/${car.imgSrc}" alt="${car.imgAlt}" class="oldImage">
        </div>
             
             </div>
            <h3>${car.name}</h3>
            <div class="carDetails">
                <span class="fa fa-calendar"></span>
                ${car.yearMade}
                <span class="fa fa-gears"></span>
                ${car.transmission}
                <span class="fa fa-gas-pump"></span>
                ${car.fuelCapacity} ${car.fuelCapacityUnit || 'L'}
                <span class="fa fa-gauge-high"></span>
                ${car.power} ${car.powerUnit || 'CC'}
            </div>
            <div class="colorBox">`;
                (Array.isArray(car.color) ? car.color : []).forEach((clr, index) => {
                    const activeClass = index === 0 ? ' active' : '';
                    str += `<span class="color-swatch${activeClass}" data-clr="${clr.name}" role="button" tabindex="0" aria-label="Select ${clr.name} color" style="--clr:${clr.code}" onclick="changeColorOfCar('${clr.img}',this,${car.id})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click()}"></span>`;
                });

             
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
    const imagePath = img.startsWith('assets/') || img.startsWith('Fah Effect/')
        ? `${base}${img}`
        : `${base}assets/cars/${img}`;
    const imageContainer = document.getElementById(`imageContainer-${id}`);
    const newImage = imageContainer.querySelector('.newImage');
    const oldImage = imageContainer.querySelector('.oldImage');
    const newImageBox = imageContainer.querySelector('.newImageBox');
    const oldImageBox = imageContainer.querySelector('.oldImageBox');
    const width = imageContainer.querySelector('.img').getBoundingClientRect().width;

    element.parentElement.querySelector('.active').classList.remove('active');
    element.classList.add('active');
    newImage.style.width = `${width}px`;
    oldImage.style.width = `${width}px`;
    oldImageBox.classList.add('fixWitdth');
    newImageBox.classList.add('fixWitdth');
    oldImageBox.style.setProperty('--w', `${width}px`);
    newImageBox.style.setProperty('--w', `${width}px`);
    newImage.src = imagePath;
    imageContainer.classList.add('animate');
    setTimeout(() => {
        imageContainer.classList.remove('animate');
        oldImage.src = imagePath;
        newImageBox.classList.remove('fixWitdth');
        oldImageBox.classList.remove('fixWitdth');
    }, 800);
}
function initInventoryFilters() {
    const form = document.getElementById('inventory-filters');
    const container = document.getElementById('cardContainer');
    if (!form || !container || typeof carsData === 'undefined') return;

    form.elements.namedItem('search').value = new URLSearchParams(window.location.search).get('search') || '';

    const applyFilters = () => {
        const formData = new FormData(form);
        const query = String(formData.get('search') || '').trim().toLowerCase();
        const minPrice = Number(formData.get('min-price')) || 0;
        const maxPriceValue = formData.get('max-price');
        const maxPrice = maxPriceValue ? Number(maxPriceValue) : Infinity;
        const makes = Array.from(formData.entries())
            .filter(([name]) => name.startsWith('make-'))
            .map(([, value]) => String(value).toLowerCase());
        const transmissions = Array.from(formData.entries())
            .filter(([name]) => name.startsWith('transmission-'))
            .map(([, value]) => String(value).toLowerCase());
        const fuels = Array.from(formData.entries())
            .filter(([name]) => name.startsWith('fuel-'))
            .map(([, value]) => String(value).toLowerCase());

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

    applyFilters();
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
    const fuelCapacity = `${car.fuelCapacity} ${car.fuelCapacityUnit || 'L'}`;
    const power = `${car.power.toLocaleString('en-US')} ${car.powerUnit || 'cc'}`;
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
    document.querySelector('#stat-capacity').parentElement.querySelector('.light').textContent = car.fuelCapacityLabel || 'Fuel capacity';
    setText('stat-year', String(car.yearMade));
    setText('stat-transmission', car.transmission);
    setText('spec-make', car.make);
    setText('spec-model', car.name);
    setText('spec-year', String(car.yearMade));
    setText('spec-fuel', fuel);
    setText('spec-capacity', fuelCapacity);
    setText('spec-power', power);
    document.querySelector('#spec-capacity').parentElement.querySelector('dt').textContent = car.fuelCapacityLabel || 'Fuel capacity';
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

function initThankYouDialog() {
    const forms = document.querySelectorAll('.contactform, footer form');
    if (!forms.length) return;

    const dialog = document.createElement('dialog');
    dialog.className = 'form-thank-you-dialog';
    dialog.setAttribute('aria-labelledby', 'form-thank-you-title');
    dialog.setAttribute('aria-describedby', 'form-thank-you-message');

    const content = document.createElement('div');
    content.className = 'form-thank-you-content';

    const icon = document.createElement('span');
    icon.className = 'fa fa-circle-check';
    icon.setAttribute('aria-hidden', 'true');

    const title = document.createElement('h2');
    title.id = 'form-thank-you-title';
    title.textContent = 'Thank you!';

    const message = document.createElement('p');
    message.id = 'form-thank-you-message';

    const closeButton = document.createElement('button');
    closeButton.type = 'button';
    closeButton.className = 'primaryColorButton';
    closeButton.textContent = 'Close';
    closeButton.addEventListener('click', () => dialog.close());

    content.append(icon, title, message, closeButton);
    dialog.append(content);
    document.body.append(dialog);

    forms.forEach(form => {
        form.addEventListener('submit', event => {
            event.preventDefault();
            message.textContent = form.classList.contains('contactform')
                ? 'Thank you for getting in touch. We appreciate your message.'
                : 'Thank you for your interest in our newsletter.';
            dialog.showModal();
        });
    });
}

initCarDetail();
initNavigationSearch();
initInventoryFilters();
initThankYouDialog();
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