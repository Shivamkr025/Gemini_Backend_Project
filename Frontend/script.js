const form = document.getElementById('askForm');
const input = document.getElementById('questionInput');
const historyEl = document.getElementById('history');
const statusEl = document.getElementById('status');

// Helper to render markdown and show short content
function addMessage(kind, text, maxLength = 300) {
    const el = document.createElement('div');
    el.className = `message ${kind}`;

    // Short content for preview
    let shortText = text;
    let isTruncated = false;
    if (text.length > maxLength) {
        shortText = text.slice(0, maxLength) + '...';
        isTruncated = true;
    }

    el.innerHTML = marked.parse(shortText);

    // If content is truncated, add "Read more" button
    if (isTruncated) {
        const btn = document.createElement('button');
        btn.textContent = 'Read more';
        btn.style.marginTop = '5px';
        btn.style.cursor = 'pointer';
        btn.onclick = () => {
            el.innerHTML = marked.parse(text);
        };
        el.appendChild(btn);
    }

    historyEl.prepend(el); // newest on top
}

// small helper to show status text
function setStatus(text) {
    statusEl.textContent = text || '';
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const question = input.value.trim();
    if (!question) return;

    addMessage('user', question);
    setStatus('Waiting for Gemini response...');
    input.disabled = true;

    try {
        const res = await fetch('http://localhost:5051/api/gemini/ask', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ question })
        });

        if (!res.ok) {
            let errText = `HTTP ${res.status}`;
            try {
                const errJson = await res.json();
                errText = errJson?.error || errJson?.message || errText;
            } catch (_) { }
            addMessage('error', `Server error: ${errText}`);
            return;
        }

        const data = await res.json();
        const answer = data?.answer ?? 'No answer returned';
        addMessage('assistant', answer);
        console.log(answer);
    } catch (err) {
        console.error(err);
        addMessage('error', `Request failed: ${err.message || err}`);
    } finally {
        setStatus('');
        input.disabled = false;
        input.value = '';
        input.focus();
    }
});
