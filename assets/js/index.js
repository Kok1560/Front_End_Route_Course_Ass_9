// Today In Space

function formatDate(date, monthLength) {
  const [year, month, day] = date.split('-').map(Number);
  const formatdate = new Date(year, month - 1, day);
  return formatdate.toLocaleDateString('en-US', { month: monthLength, day: 'numeric', year: 'numeric' });
};

// console.log(formatDate("2026-12-25", "short"))

async function todayInSpaceData(date = "all") {
  let data = await fetch("https://science.nasa.gov/wp-json/wp/v2/apod-basic");
  if (!data.ok) {
    apodLoading.classList.add("hidden");
    throw new Error(`HTTP ${data.status}`);
  };

  // console.log(data)
  let allDates = await data.json();

  const apodDate = document.getElementById("apod-date");
  const apodImage = document.getElementById("apod-image");
  const apodTitle = document.getElementById("apod-title");
  const apodDateDetail = document.getElementById("apod-date-detail");
  const apodExplanation = document.getElementById("apod-explanation");
  const apodCopyright = document.getElementById("apod-copyright");
  const apodDateInfo = document.getElementById("apod-date-info");
  const apodMediaType = document.getElementById("apod-media-type");


  // if (!dateRegex.test(date)) {
  //     console.log("Please Enter Valid Date with this Format (YYYY-MM-DD)");
  // } else if (date > today || date < formattedPastDate) {
  //     console.log(`Please enter Date From ${formattedPastDate} to ${today}`)
  //     apodLoading.classList.remove("hidden")
  // } else {
  for (let i = 0; i < allDates.length; i++) {
    if (date == allDates[i].date) {
      // console.log(allDates[i]);
      apodLoading.classList.add("hidden")
      apodDate.innerHTML = `Astronomy Picture of the Day - ${formatDate(date, "long")}`;
      apodImage.setAttribute("src", allDates[i].hdurl)
      apodImage.setAttribute("alt", allDates[i].alt)
      apodImage.setAttribute("class", "w-full h-full object-cover")
      apodTitle.innerHTML = allDates[i].title;
      apodDateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>${date}`;
      apodExplanation.innerHTML = `${allDates[i].explanation}`;
      apodCopyright.innerHTML = `${allDates[i].copyright}`;
      apodDateInfo.innerHTML = date;
      apodMediaType.innerHTML = allDates[i].media_type;
      break;
    }

  }
  // }
}



const today = new Date().toISOString().split('T')[0];
const pastDate = new Date();
pastDate.setDate(pastDate.getDate() - 24);
const formattedPastDate = pastDate.toLocaleDateString('en-CA');

const apodLoading = document.getElementById("apod-loading");
const todayApodBtn = document.getElementById("today-apod-btn");
const apodDateInput = document.getElementById("apod-date-input");
const nextSibling = apodDateInput.nextElementSibling;
const loadDateBtn = document.getElementById("load-date-btn");


apodDateInput.value = today;
apodDateInput.max = today;
apodDateInput.min = formattedPastDate;

todayApodBtn.addEventListener("click", () => {
  todayInSpaceData(today)
  apodDateInput.value = today;
  nextSibling.innerHTML = formatDate(today, "short");
});

nextSibling.innerHTML = formatDate(today, "short");

apodDateInput.addEventListener("change", (e) => {
  nextSibling.innerHTML = formatDate(e.target.value, "short")
});

loadDateBtn.addEventListener("click", () => { todayInSpaceData(apodDateInput.value) });

todayInSpaceData(today);


const navLinks = document.querySelectorAll("nav a");
// console.log(navLinks);

const appSections = document.querySelectorAll(".app-section");

for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", (e) => {
    // console.log(e.currentTarget.getAttribute("data-section"));
    for (let j = 0; j < navLinks.length; j++) {
      if (navLinks[j].getAttribute("data-section") == e.currentTarget.getAttribute("data-section")) {
        appSections[j].classList.remove("hidden")
        navLinks[j].classList.add("bg-blue-500/10", "text-blue-40");
        navLinks[j].classList.remove("text-slate-300", "hover:bg-slate-800");

      } else {
        appSections[j].classList.add("hidden");
        navLinks[j].classList.remove("bg-blue-500/10", "text-blue-40");
        navLinks[j].classList.add("text-slate-300", "hover:bg-slate-800");
      }
    }
  });
}


// Launches

async function launchData() {
  let data = await fetch("https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10");
  if (!data.ok) throw new Error(`HTTP ${data.status}`);
  let tenLaunches = await data.json();
  let launchesData = tenLaunches.results;
  // console.log(launchesData)
  const featuredLaunch = document.getElementById("featured-launch");
  let isoString = launchesData[0].net;
  let date = new Date(isoString);
  let formattedDate = date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC'
  });
  let formattedTime = date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'UTC',
    timeZoneName: 'short'
  });
  featuredLaunch.innerHTML = `<div
              class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
            >
              <div
                class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
              ></div>
              <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-4">
                      <span
                        class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
                      >
                        <i class="fas fa-star"></i>
                        Featured Launch
                      </span>
                      <span
                        class="px-4 py-1.5 bg-yellow-500/20 text-yellow-400 rounded-full text-sm font-semibold"
                      >
                        ${launchesData[0].status.abbrev}
                      </span>
                    </div>
                    <h3 class="text-3xl font-bold mb-3 leading-tight">
                      ${launchesData[0].name}
                    </h3>
                    <div
                      class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
                    >
                      <div class="flex items-center gap-2">
                        <i class="fas fa-building"></i>
                        <span>${launchesData[0].launch_service_provider.name}</span>
                      </div>
                      <div class="flex items-center gap-2">
                        <i class="fas fa-rocket"></i>
                        <span>${launchesData[0].rocket.configuration.full_name}</span>
                      </div>
                    </div>
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-calendar"></i>
                          Launch Date
                        </p>
                        <p class="font-semibold">${formattedDate}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-clock"></i>
                          Launch Time
                        </p>
                        <p class="font-semibold">${formattedTime}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-map-marker-alt"></i>
                          Location
                        </p>
                        <p class="font-semibold text-sm">${launchesData[0].pad.location.name}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-globe"></i>
                          Country
                        </p>
                        <p class="font-semibold">${launchesData[0].pad.country.name}</p>
                      </div>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-6">
                      ${launchesData[0].mission.description}
                    </p>
                  </div>
                  <div class="flex flex-col md:flex-row gap-3">
                    <button
                      class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <i class="fas fa-info-circle"></i>
                      View Full Details
                    </button>
                    <div class="icons self-end md:self-center">
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="far fa-heart"></i>
                      </button>
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="fas fa-bell"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="relative">
                  <div
                    class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
                  >
                    <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->
                    ${launchesData[0].image.image_url ? `<img src=${launchesData[0].image.image_url} alt=${launchesData[0].name} class="w-full h-full object-cover">` : `<div
                      class="flex items-center justify-center h-full min-h-[400px] bg-slate-800"
                    >
                      <i class="fas fa-rocket text-9xl text-slate-700/50"></i>
                    </div>`}
                    <div
                      class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
                    ></div>
                  </div>
                </div>
              </div>
            </div>`;

  const launchesGrid = document.getElementById("launches-grid");
  let cartona = "";
  for (let i = 1; i < launchesData.length; i++) {
    let isoString = launchesData[i].net;
    let date = new Date(isoString);
    let formattedDate = date.toLocaleDateString('en-US', { month: "short", day: 'numeric', year: 'numeric' });
    let formattedTime = date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'UTC',
      timeZoneName: 'short'
    });
    cartona += `            <div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center"
              >
              ${launchesData[0].image.image_url ? `<img src=${launchesData[i].image.image_url} alt=${launchesData[i].name} class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">` : `<i class="fas fa-space-shuttle text-5xl text-slate-700"></i>`}
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    ${launchesData[i].status.abbrev}
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                    ${launchesData[i].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${launchesData[i].launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${formattedDate}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${formattedTime}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${launchesData[i].rocket.configuration.full_name}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${launchesData[i].pad.location.name}</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>`;
  }

  launchesGrid.innerHTML = cartona;
}

launchData()


// Planets

async function planetsData() {
  let data = await fetch("https://solar-system-opendata-proxy.vercel.app/api/planets");
  let planets = await data.json();
  let finalPlanetsData = await planets.bodies;
  const planetDetailImage = document.getElementById("planet-detail-image");
  const planetDetailName = document.getElementById("planet-detail-name");
  const planetDetailDescription = document.getElementById("planet-detail-description");
  const planetDistance = document.getElementById("planet-distance");
  const planetRadius = document.getElementById("planet-radius");
  const planetMass = document.getElementById("planet-mass");
  const planetDensity = document.getElementById("planet-density");
  const planetOrbitalPeriod = document.getElementById("planet-orbital-period");
  const planetRotation = document.getElementById("planet-rotation");
  const planetMoons = document.getElementById("planet-moons");
  const planetGravity = document.getElementById("planet-gravity");
  const planetVolume = document.getElementById("planet-volume");
  const planetFacts = document.querySelectorAll("#planet-facts li span");
  const planplanetPerihelionetFacts = document.getElementById("planet-perihelion");
  const planetAphelion = document.getElementById("planet-aphelion");
  const planetEccentricity = document.getElementById("planet-eccentricity");
  const planetInclination = document.getElementById("planet-inclination");
  const planetAxialTilt = document.getElementById("planet-axial-tilt");
  const planetTemp = document.getElementById("planet-temp");
  const planetEscape = document.getElementById("planet-escape");

  planetDetailImage.setAttribute("src", finalPlanetsData[6].image);
  planetDetailImage.setAttribute("alt", finalPlanetsData[6].englishName)
  planetDetailName.innerText = finalPlanetsData[6].englishName;
  planetDetailDescription.innerText = finalPlanetsData[6].description;
  planetDistance.innerText = `${(finalPlanetsData[6].semimajorAxis / 1_000_000).toFixed(1)} KM`;
  planetRadius.innerText = `${Math.trunc(finalPlanetsData[6].meanRadius)} KM`;
  planetMass.innerText = `${(finalPlanetsData[6].mass.massValue).toFixed(5)} x 10^24 kg`;
  planetDensity.innerText = `${(finalPlanetsData[6].density).toFixed(2)} g/cm³`;
  planetOrbitalPeriod.innerText = `${(finalPlanetsData[6].sideralOrbit).toFixed(2)} days`;
  planetRotation.innerText = `${(finalPlanetsData[6].sideralRotation).toFixed(2)} hours`;
  planetMoons.innerText = finalPlanetsData[j].moons ? finalPlanetsData[6].moons.length : 0;
  planetGravity.innerText = `${(finalPlanetsData[6].gravity).toFixed(2)} m/s²`;
  planetVolume.innerText = `${finalPlanetsData[6].vol.volValue} × 10^12 km³`;
  planetFacts[0].innerText = `Mass: ${planetMass.innerText}`;
  planetFacts[1].innerText = `Surface gravity: ${planetGravity.innerText}`;
  planetFacts[2].innerText = `Density: ${planetDensity.innerText}`;
  planetFacts[3].innerText = `Axial tilt: ${finalPlanetsData[6].axialTilt}°`;
  planplanetPerihelionetFacts.innerText = `${(finalPlanetsData[6].perihelion / 1_000_000).toFixed(1)} KM`
  planetAphelion.innerText = `${(finalPlanetsData[6].aphelion / 1_000_000).toFixed(1)}M KM`
  planetEccentricity.innerText = finalPlanetsData[6].eccentricity;
  planetInclination.innerText = finalPlanetsData[6].inclination ? finalPlanetsData[j].inclination : "N/A";
  planetAxialTilt.innerText = `${(finalPlanetsData[6].axialTilt).toFixed(2)}°`;
  planetTemp.innerText = `${finalPlanetsData[6].avgTemp}°C`
  planetEscape.innerText = `${(finalPlanetsData[6].escape / 1000).toFixed(2)} km/s`


  const planetsGrid = document.querySelectorAll("#planets-grid .planet-card");
  for (let i = 0; i < planetsGrid.length; i++) {
    planetsGrid[i].addEventListener("click", (e) => {
      // console.log(e.currentTarget.getAttribute("data-planet-id"))
      for (let j = 0; j < planetsGrid.length; j++) {
        if (e.currentTarget.getAttribute("data-planet-id") == finalPlanetsData[j].englishName.toLowerCase()) {
          // const planetDetailImage = document.getElementById("planet-detail-image");
          // const planetDetailName = document.getElementById("planet-detail-name");
          // const planetDetailDescription = document.getElementById("planet-detail-description");
          // const planetDistance = document.getElementById("planet-distance");
          // const planetRadius = document.getElementById("planet-radius");
          // const planetMass = document.getElementById("planet-mass");
          // const planetDensity = document.getElementById("planet-density");
          // const planetOrbitalPeriod = document.getElementById("planet-orbital-period");
          // const planetRotation = document.getElementById("planet-rotation");
          // const planetMoons = document.getElementById("planet-moons");
          // const planetGravity = document.getElementById("planet-gravity");
          // const planetVolume = document.getElementById("planet-volume");
          // const planetFacts = document.querySelectorAll("#planet-facts li span");
          // const planplanetPerihelionetFacts = document.getElementById("planet-perihelion");
          // const planetAphelion = document.getElementById("planet-aphelion");
          // const planetEccentricity = document.getElementById("planet-eccentricity");
          // const planetInclination = document.getElementById("planet-inclination");
          // const planetAxialTilt = document.getElementById("planet-axial-tilt");
          // const planetTemp = document.getElementById("planet-temp");
          // const planetEscape = document.getElementById("planet-escape");


          planetDetailImage.setAttribute("src", finalPlanetsData[j].image);
          planetDetailImage.setAttribute("alt", finalPlanetsData[j].englishName)
          planetDetailName.innerText = finalPlanetsData[j].englishName;
          planetDetailDescription.innerText = finalPlanetsData[j].description;
          planetDistance.innerText = `${(finalPlanetsData[j].semimajorAxis / 1_000_000).toFixed(1)} KM`;
          planetRadius.innerText = `${Math.trunc(finalPlanetsData[j].meanRadius)} KM`;
          planetMass.innerText = `${(finalPlanetsData[j].mass.massValue).toFixed(5)} x 10^24 kg`;
          planetDensity.innerText = `${(finalPlanetsData[j].density).toFixed(2)} g/cm³`;
          planetOrbitalPeriod.innerText = `${(finalPlanetsData[j].sideralOrbit).toFixed(2)} days`;
          planetRotation.innerText = `${(finalPlanetsData[j].sideralRotation).toFixed(2)} hours`;
          planetMoons.innerText = finalPlanetsData[j].moons ? finalPlanetsData[j].moons.length : 0;
          planetGravity.innerText = `${(finalPlanetsData[j].gravity).toFixed(2)} m/s²`;
          planetVolume.innerText = `${finalPlanetsData[j].vol.volValue} × 10^12 km³`;
          planetFacts[0].innerText = `Mass: ${planetMass.innerText}`;
          planetFacts[1].innerText = `Surface gravity: ${planetGravity.innerText}`;
          planetFacts[2].innerText = `Density: ${planetDensity.innerText}`;
          planetFacts[3].innerText = `Axial tilt: ${finalPlanetsData[j].axialTilt}°`;

          planplanetPerihelionetFacts.innerText = `${(finalPlanetsData[j].perihelion / 1_000_000).toFixed(1)} KM`
          planetAphelion.innerText = `${(finalPlanetsData[j].aphelion / 1_000_000).toFixed(1)}M KM`
          planetEccentricity.innerText = finalPlanetsData[j].eccentricity;
          planetInclination.innerText = finalPlanetsData[j].inclination ? finalPlanetsData[j].inclination : "N/A";
          planetAxialTilt.innerText = `${(finalPlanetsData[j].axialTilt).toFixed(2)}°`;
          planetTemp.innerText = `${finalPlanetsData[j].avgTemp}°C`
          planetEscape.innerText = `${(finalPlanetsData[j].escape / 1000).toFixed(2)} km/s`

          break;
        }

      };
    })
  }
}

planetsData()