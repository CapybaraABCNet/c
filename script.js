const data = [
        { ID: 1, Text: "Первый документ" },
        { ID: 2, Text: "Второй документ" },
        { ID: 3, Text: "Третий документ" },
        
    ];

    document.getElementById('searchForm').addEventListener('submit', function(event) {
        event.preventDefault(); 

        const query = document.getElementById('query').value.toLowerCase();
        const results = data.filter(doc => doc.Text.toLowerCase().includes(query));

        const resultsDiv = document.getElementById('results');
        resultsDiv.innerHTML = ''; 

        if (results.length === 0) {
            resultsDiv.innerHTML = '<p>Нет результатов.</p>';
            return;
        }

        results.forEach(doc => {
            const resultItem = document.createElement('div');
            resultItem.className = 'result-item';
            resultItem.textContent = `ID: ${doc.ID}, Текст: ${doc.Text}`;
            resultItem.onclick = () => {
                
                if (doc.ID === 1) {
                    window.location.href = 'index';
                } else if (doc.ID === 2) {
                    window.location.href = 'game'; 
                } else {
                    window.location.href = `document.html?id=${doc.ID}`; 
                }
            };
            resultsDiv.appendChild(resultItem);
        });
    });