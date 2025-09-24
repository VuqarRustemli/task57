let apiKey = "test";
let url = `https://content.guardianapis.com/search?api-key=${apiKey}`;

fetch(url)
    .then(res => res.json())
    .then(data => {
        let articles = data.response.results;
        let newsContainer = document.getElementById("news");

        articles.forEach(article => {
            let div = document.createElement("div");
            div.innerHTML = `
            <h3><a href="${article.webUrl}" target="_blank">${article.webTitle}</a></h3>
            <p>${article.sectionName} | ${article.webPublicationDate}</p>
            <hr>
          `;
            newsContainer.appendChild(div);
        });
    })
    .catch(err => console.error("Xəta:", err));