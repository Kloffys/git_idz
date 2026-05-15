const repoList = document.getElementById("repoList");
const repoDetails = document.getElementById("repoDetails");

async function getRepos() {
    const username = document.getElementById("username").value;

    repoList.innerHTML = "";
    repoDetails.innerHTML = "";

    const response = await fetch(`https://api.github.com/users/${username}/repos`);
    const repos = await response.json();

    repos.forEach(repo => {
        const li = document.createElement("li");
        li.textContent = repo.name;

        li.onclick = () => getRepoDetails(username, repo.name);

        repoList.appendChild(li);
    });
}

async function getRepoDetails(username, repoName) {
    repoDetails.innerHTML = "Завантаження...";

    const repoRes = await fetch(`https://api.github.com/repos/${username}/${repoName}`);
    const repo = await repoRes.json();

    const langRes = await fetch(repo.languages_url);
    const languages = await langRes.json();

    const commitsRes = await fetch(`https://api.github.com/repos/${username}/${repoName}/commits`);
    const commits = await commitsRes.json();

    let html = `
        <h2>${repo.name}</h2>
        <p><b>Опис:</b> ${repo.description || "Немає"}</p>
        <p><b>URL:</b> <a href="${repo.html_url}" target="_blank">${repo.html_url}</a></p>
        <p><b>Створено:</b> ${repo.created_at}</p>
        <p><b>Оновлено:</b> ${repo.updated_at}</p>
        
        <h3>Мови:</h3>
        <ul>
    `;

    for (let lang in languages) {
        html += `<li>${lang}</li>`;
    }

    html += `</ul><h3>Коміти:</h3><ul>`;

    commits.slice(0, 10).forEach(commit => {
        html += `
            <li>
                <b>${commit.commit.author.date}</b><br>
                ${commit.sha.substring(0, 7)}<br>
                ${commit.commit.message}
            </li>
        `;
    });

    html += "</ul>";

    repoDetails.innerHTML = html;
}