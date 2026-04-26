// Handles form submission and fetching notes

document.addEventListener('DOMContentLoaded', function() {
    fetchNotes();

    document.getElementById('noteForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        const title = document.getElementById('title').value.trim();
        const content = document.getElementById('content').value.trim();
        const formMessage = document.getElementById('formMessage');
        formMessage.textContent = '';
        if (!title || !content) {
            formMessage.textContent = 'Both fields are required.';
            return;
        }
        try {
            const res = await fetch('../backend/add_note.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, content })
            });
            const data = await res.json();
            if (data.success) {
                document.getElementById('noteForm').reset();
                fetchNotes();
            } else {
                formMessage.textContent = data.message || 'Error adding note.';
            }
        } catch (err) {
            formMessage.textContent = 'Server error.';
        }
    });
});

async function fetchNotes() {
    const notesList = document.getElementById('notesList');
    notesList.innerHTML = 'Loading...';
    try {
        const res = await fetch('../backend/get_notes.php');
        const data = await res.json();
        if (Array.isArray(data)) {
            if (data.length === 0) {
                notesList.innerHTML = '<p>No notes yet.</p>';
            } else {
                notesList.innerHTML = data.map(note => `
                    <div class="note">
                        <div class="note-title">${note.title}</div>
                        <div class="note-content">${note.content}</div>
                        <div class="note-date">${note.created_at}</div>
                    </div>
                `).join('');
            }
        } else {
            notesList.innerHTML = '<p>Error loading notes.</p>';
        }
    } catch (err) {
        notesList.innerHTML = '<p>Server error.</p>';
    }
}
