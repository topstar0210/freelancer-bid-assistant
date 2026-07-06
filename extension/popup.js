const API_BASE = 'http://localhost:4000';

async function getActiveTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

async function sendToContent(type, payload = {}) {
  const tab = await getActiveTab();
  return chrome.tabs.sendMessage(tab.id, { type, ...payload });
}

document.getElementById('generate').addEventListener('click', async () => {
  const proposalBox = document.getElementById('proposal');
  proposalBox.value = 'Generating...';

  try {
    const project = await sendToContent('GET_PROJECT_DATA');
    const res = await fetch(`${API_BASE}/api/generate-bid`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        project,
        amount: document.getElementById('amount').value,
        timeline: document.getElementById('timeline').value
      })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to generate bid');
    proposalBox.value = data.proposal;
  } catch (err) {
    proposalBox.value = `Error: ${err.message}`;
  }
});

document.getElementById('copy').addEventListener('click', async () => {
  const text = document.getElementById('proposal').value;
  await navigator.clipboard.writeText(text);
});

document.getElementById('fill').addEventListener('click', async () => {
  const proposal = document.getElementById('proposal').value;
  await sendToContent('FILL_PROPOSAL', { proposal });
});
