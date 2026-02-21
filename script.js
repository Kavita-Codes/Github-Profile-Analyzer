const input = document.getElementById("username");
const searchBtn = document.getElementById("search-btn");
const suggestions = document.getElementById("suggestions");
const profile = document.getElementById("profile");
const repos = document.getElementById("repos");

/* ===== AUTOCOMPLETE SEARCH ===== */
input.addEventListener("input", async () => {

    const query = input.value.trim();
    if(query.length < 2){
        suggestions.style.display = "none";
        return;
    }

    const res = await fetch(`https://api.github.com/search/users?q=${query}`);
    const data = await res.json();

    suggestions.innerHTML = data.items.slice(0,5).map(user => `
        <div onclick="selectUser('${user.login}')">
            ${user.login}
        </div>
    `).join("");

    suggestions.style.display = "block";
});

/* ===== CLICK SUGGESTION ===== */
async function selectUser(username){
    input.value = username;
    suggestions.style.display = "none";
    fetchProfile(username);
}

/* ===== SEARCH BUTTON ===== */
searchBtn.addEventListener("click", ()=>{
    fetchProfile(input.value.trim());
});

/* ===== FETCH PROFILE ===== */
async function fetchProfile(username){

    if(!username) return;

    profile.innerHTML = "Loading...";
    repos.innerHTML = "";

    const userRes = await fetch(`https://api.github.com/users/${username}`);
    const user = await userRes.json();

    const repoRes = await fetch(user.repos_url);
    const repoData = await repoRes.json();

    renderProfile(user, repoData);
    renderRepos(repoData);
}

/* ===== RENDER PROFILE ===== */
function renderProfile(user, repoData){

    const stars = repoData.reduce((a,r)=>a+r.stargazers_count,0);

    profile.innerHTML = `
        <div class="profile-card">
            <img src="${user.avatar_url}" class="avatar">

            <div class="profile-info">
                <h2>${user.name || user.login}</h2>
                <p>${user.bio || ""}</p>

                <div class="stats">
                    <span>Repos: ${user.public_repos}</span>
                    <span>Followers: ${user.followers}</span>
                    <span>Stars: ${stars}</span>
                </div>

                <a href="${user.html_url}" target="_blank" rel="noopener noreferrer" class="profile-btn">
                    View on GitHub →
                </a>
            </div>
        </div>
    `;
}

/* ===== RENDER REPOS ===== */
function renderRepos(repoData){

    repos.innerHTML = repoData.slice(0,6).map(repo => `
        <div class="repo-card">
            <h3>${repo.name}</h3>
            <p>${repo.description || ""}</p>

            <div class="repo-meta">
                ⭐ ${repo.stargazers_count}
                • ${repo.language || "N/A"}
            </div>

            <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="repo-link">
                View Details →
            </a>
        </div>
    `).join("");
}