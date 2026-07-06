function getText(selector) {
  const el = document.querySelector(selector);
  return el ? el.innerText.trim() : '';
}

function extractProjectData() {
  const title =
    getText('h1') ||
    getText('[data-testid="project-title"]') ||
    document.title.replace('| Freelancer', '').trim();

  const bodyText = document.body.innerText || '';

  const budgetMatch = bodyText.match(/\$\d+[\d,]*(?:\s?-\s?\$\d+[\d,]*)?/);
  const budget = budgetMatch ? budgetMatch[0] : '';

  const skills = Array.from(document.querySelectorAll('a[href*="/jobs/"]'))
    .map(a => a.innerText.trim())
    .filter(Boolean)
    .slice(0, 12);

  const descriptionCandidates = Array.from(document.querySelectorAll('p, div'))
    .map(el => el.innerText.trim())
    .filter(text => text.length > 120 && text.length < 5000);

  const description = descriptionCandidates[0] || bodyText.slice(0, 2500);

  return {
    url: location.href,
    title,
    budget,
    skills,
    description
  };
}

function findProposalTextarea() {
  const textareas = Array.from(document.querySelectorAll('textarea'));
  return textareas.find(t => /proposal|describe|bid|message/i.test(t.placeholder || t.name || t.id || '')) || textareas[0];
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'GET_PROJECT_DATA') {
    sendResponse(extractProjectData());
    return true;
  }

  if (message.type === 'FILL_PROPOSAL') {
    const textarea = findProposalTextarea();
    if (!textarea) {
      sendResponse({ ok: false, error: 'Could not find proposal textarea on this page.' });
      return true;
    }

    textarea.focus();
    textarea.value = message.proposal || '';
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
    textarea.dispatchEvent(new Event('change', { bubbles: true }));
    sendResponse({ ok: true });
    return true;
  }
});
