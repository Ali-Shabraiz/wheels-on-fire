const totalHeroImages = 12;
const RandomNumber = Math.ceil(Math.random() * totalHeroImages);
const heroImageUrl = "../assets/site/home-hero-"+RandomNumber+'.png';
const heroImageUrlMobile = "../assets/site/mobile-hero-"+RandomNumber+'.jpeg';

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

function initScrolledNavigation() {
    const navs = document.querySelectorAll('nav');
    const updateScrolledState = () => {
        const isScrolled = window.scrollY > 24;
        navs.forEach(nav => nav.classList.toggle('nav-scrolled', isScrolled));
    };

    updateScrolledState();
    window.addEventListener('scroll', updateScrolledState, { passive: true });
}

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

function initIntroVideo() {
    const buttons = Array.from(document.querySelectorAll('.hero-section .buttons button'))
        .filter(button => button.querySelector('.fa-play'));
    if (!buttons.length) return;

    const dialog = document.createElement('dialog');
    dialog.className = 'intro-video-dialog';
    dialog.setAttribute('aria-label', 'Wheels on Fire introduction');
    dialog.innerHTML = `
        <button class="intro-video-close" type="button" aria-label="Close intro video">&times;</button>
        <video controls autoplay playsinline preload="none" aria-label="Wheels on Fire introduction"></video>
    `;
    document.body.append(dialog);
    const base = (document.body.classList.contains('homePage')) ? './' : '../';
    const video = dialog.querySelector('video');
    const closeButton = dialog.querySelector('.intro-video-close');
    const videoUrl = new URL(`${base}assets/site/Intro_video.mp4`, window.location.href).href;

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            video.src = videoUrl;
            dialog.showModal();
            video.play().catch(error => {
                console.error('Unable to play the intro video:', error);
            });
        });
    });

    const stopVideo = () => {
        video.pause();
        video.removeAttribute('src');
        video.load();
    };

    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', stopVideo);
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
function changeColorOfCar(img,element, id,imgPreFix = '') {
    const imagePath = getCarImagePath(img,imgPreFix);
    const imageContainer = document.getElementById(`imageContainer-${id}`);
    const newImage = imageContainer.querySelector('.newImage');
    const oldImage = imageContainer.querySelector('.oldImage');
    const newImageBox = imageContainer.querySelector('.newImageBox');
    const oldImageBox = imageContainer.querySelector('.oldImageBox');

    element.parentElement.querySelectorAll('.active').forEach(active => {
        active.classList.remove('active');
        if (active.hasAttribute('aria-pressed')) active.setAttribute('aria-pressed', 'false');
    });
    element.classList.add('active');
    if (element.hasAttribute('aria-pressed')) element.setAttribute('aria-pressed', 'true');

    // Remember the latest click, so a slower, older image cannot replace it
    imageContainer.latestImage = imagePath;

    // Load the image in the background first
    const loader = new Image();
    loader.src = imagePath;
    loader.decode()
        .then(() => {
            if (imageContainer.latestImage !== imagePath) return;

            // If the previous effect is still running, finish it first
            if (imageContainer.effectTimer) {
                clearTimeout(imageContainer.effectTimer);
                oldImage.src = newImage.src;
                imageContainer.classList.remove('animate');
                void imageContainer.offsetWidth; // lets the animation restart
            }

            const width = imageContainer.querySelector('.img').getBoundingClientRect().width;
            newImage.style.width = `${width}px`;
            oldImage.style.width = `${width}px`;
            oldImageBox.style.setProperty('--w', `${width}px`);
            newImageBox.style.setProperty('--w', `${width}px`);
            oldImageBox.classList.add('fixWitdth');
            newImageBox.classList.add('fixWitdth');
            newImage.src = imagePath;
            imageContainer.classList.add('animate');

            imageContainer.effectTimer = setTimeout(() => {
                imageContainer.effectTimer = null;
                imageContainer.classList.remove('animate');
                oldImage.src = imagePath;
                newImageBox.classList.remove('fixWitdth');
                oldImageBox.classList.remove('fixWitdth');
            }, 800);
        })
        .catch(() => console.error('Image failed to load:', imagePath));
}

function getCarImagePath(image) {
    let prefix = (document.body.classList.contains('carDetail') ? 'Transparent-' : '')
  
    let index = image.lastIndexOf("/");
    let newImgPath = image.slice(0, index + 1) + prefix + image.slice(index + 1);
      if (prefix == 'Transparent-') {
        newImgPath = newImgPath.replace(/\.[^/.]+$/, '.png');
    }
    console.log(newImgPath)
    const imagePath = newImgPath.startsWith('assets/')
        ? `${base}${newImgPath}`
        : `${base}assets/cars/${newImgPath}`;
    return new URL(imagePath, window.location.href).href;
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
    const notFound = document.getElementById('car-not-found');
    if (!hero || !content || !notFound || typeof carsData === 'undefined') return;

    const carId = new URLSearchParams(window.location.search).get('id');
    const car = carsData.find(item => String(item.id) === carId);
    if (!car) {
        document.title = 'Car not found | Wheels on Fire';
        document.body.classList.add('car-detail-not-found-page');
        return;
    }

    const setText = (id, value) => {
        document.getElementById(id).textContent = value;
    };
    const fuel = car.fuel ? car.fuel.charAt(0).toUpperCase() + car.fuel.slice(1) : 'Not specified';
    const fuelCapacityLabel = car.fuelCapacityLabel || 'Fuel capacity';
    const fuelCapacity = car.fuelCapacity == null
        ? 'Not specified'
        : `${car.fuelCapacity.toLocaleString('en-US')} ${car.fuelCapacityUnit || 'L'}`;
    const power = car.power == null
        ? 'Not specified'
        : `${car.power.toLocaleString('en-US')} ${car.powerUnit || 'cc'}`;
    const price = `$${car.price.toLocaleString('en-US')}`;
    const colors = Array.isArray(car.color)
        ? car.color
        : (car.color ? [{ name: car.color, code: car.color }] : []);

    document.title = `${car.name} | Wheels on Fire`;
    setText('car-subtitle', `${car.yearMade} / ${car.make} / ${fuel}`);
    setText('car-name', car.name);
    setText('car-price', price);
    setText('overview-heading', car.name);
    setText('overview-copy', `${car.name} is a ${car.yearMade} ${car.make} vehicle powered by ${fuel.toLowerCase()} and equipped with ${car.transmission || 'an unspecified'} transmission.`);

    const imageContainer = document.getElementById('car-image-container');
    imageContainer.id = `imageContainer-${car.id}`;
    const image = imageContainer.querySelector('.newImage');
    const oldImage = imageContainer.querySelector('.oldImage');
    image.src = getCarImagePath(car.imgSrc);
    image.alt = car.imgAlt || car.name;
    oldImage.src = image.src;
    oldImage.alt = image.alt;

    const highlightValues = [
        ['fa-calendar', 'Year', String(car.yearMade)],
        ['fa-gas-pump', 'Fuel type', fuel],
        ['fa-droplet', fuelCapacityLabel, fuelCapacity],
        ['fa-gauge-high', car.powerUnit ? 'Power' : 'Displacement', power],
        ['fa-gears', 'Transmission', car.transmission || 'Not specified']
    ];
    const highlights = document.getElementById('car-highlights');
    highlightValues.forEach(([icon, label, value]) => {
        const item = document.createElement('li');
        item.innerHTML = `<span class="fa ${icon}" aria-hidden="true"></span>
            <span class="bottom"><span><span class="light"></span><br><span class="highLighted"></span></span></span>`;
        item.querySelector('.light').textContent = label;
        item.querySelector('.highLighted').textContent = value;
        highlights.appendChild(item);
    });

    const specifications = [
        ['Make', car.make],
        ['Model', car.name],
        ['Year', String(car.yearMade)],
        ['Fuel type', fuel],
        [fuelCapacityLabel, fuelCapacity],
        [car.powerUnit ? 'Power' : 'Displacement', power],
        ['Transmission', car.transmission || 'Not specified'],
        ['Price', price],
        ['Available colors', colors.map(color => color.name).join(', ') || 'Not specified']
    ];
    const specContainer = document.getElementById('car-specifications');
    const specColumns = [document.createElement('dl'), document.createElement('dl')];
    specifications.forEach(([label, value], index) => {
        const row = document.createElement('div');
        const term = document.createElement('dt');
        const description = document.createElement('dd');
        term.textContent = label;
        description.textContent = value;
        row.append(term, description);
        specColumns[index % specColumns.length].appendChild(row);
    });
    specContainer.replaceChildren(...specColumns);

    const colorContainer = document.getElementById('car-color-swatches');
    const colorBox = document.getElementById('car-color-box');
    colorBox.hidden = !colors.some(color => color.img);
    let hasActiveColor = false;
    colors.forEach(color => {
        if (!color.img) return;

        const swatch = document.createElement('button');
        swatch.type = 'button';
        const isActive = !hasActiveColor;
        hasActiveColor = true;
        swatch.className = `circle${isActive ? ' active' : ''}`;
        swatch.dataset.clr = color.name;
        swatch.title = color.name;
        swatch.setAttribute('aria-label', `Show ${color.name}`);
        swatch.setAttribute('aria-pressed', String(isActive));
        swatch.style.setProperty('--clr', color.code || color.name);
        swatch.addEventListener('click', () => {
            changeColorOfCar(color.img, swatch, car.id,'transparent-');
            image.alt = `${car.imgAlt || car.name} - ${color.name}`;
            oldImage.alt = image.alt;
        });
        colorContainer.appendChild(swatch);
    });

    hero.hidden = false;
    content.hidden = false;
    notFound.hidden = true;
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
initScrolledNavigation();
initNavigationSearch();
initIntroVideo();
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