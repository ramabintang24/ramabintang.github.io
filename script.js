const profileData = {
    name: "Starss 969",
    bio: "",
    image: "./profile.png"
};

const linksData = [
    {
        title: "GitHub",
        url: "https://github.com/ramabintang24",
        icon: "fa-brands fa-github"

    },
    {
        title: "LinkedIn",
        url: "https://www.linkedin.com/in/rama-bintang-samudra-uda-a-a266962b6/",
        icon: "fa-brands fa-linkedin"
    },
    {
        title: "Email",
        url: "mailto:rama.bintang@sarana.ai",
        icon: "fa-solid fa-envelope"
    }
];

// render profile
const profileContainer = document.getElementById("profile-container");


// render links
const linksContainer = document.getElementById("links-container");

document.title = `Linktree | ${profileData.name}`;

profileContainer.innerHTML = `
    <img src="${profileData.image}" 
    class="avatar" 
    width="150"
    height="150"
    alt="foto - ${profileData.name}">
    <h1 class="name">${profileData.name}</h1>
    <p class="bio">${profileData.bio}</p>
`;

linksData.forEach(link => {
    const anchor = document.createElement("a");
    anchor.href = link.url;
    anchor.className = link?.highlight ? 'link-card-highlight' : "link-card";

    if (link?.url.startsWith("mailto:")) {
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
    }

    anchor.innerHTML = `
        <i class="${link.icon}"></i>
        <span>${link.title}</span>
    `;

    linksContainer.appendChild(anchor);
});

document.getElementById("year").innerHTML = new Date().getFullYear();

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");
const body = document.body;

if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-theme");
    themeIcon.classList.replace("fa-moon", "fa-sun");
}

themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-theme");
    const isDark = body.classList.contains("dark-theme");

    if (isDark) {
        themeIcon.classList.replace("fa-moon", "fa-sun");
        localStorage.setItem("theme", "dark");
    } else {
        themeIcon.classList.replace("fa-sun", "fa-moon");
        localStorage.setItem("theme", "light");
    }
});

const shareButton = document.getElementById("share-button");
const toast = document.getElementById("toast");

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2000);
}

shareButton.addEventListener("click", async () => {
    const shareData = {
        title: document.title,
        text: "Check out my linktree",
        url: window.location.href
    };

    try {
        if (navigator.share) {
            // HP / browser yang mendukung Web Share
            await navigator.share(shareData);
        } else {
            // Fallback desktop: salin link ke clipboard
            await navigator.clipboard.writeText(shareData.url);
            showToast("Link berhasil disalin!");
        }
    } catch (error) {
        // AbortError = user menutup dialog share, abaikan
        if (error.name !== "AbortError") {
            console.error("Error sharing link:", error);
        }
    }
});