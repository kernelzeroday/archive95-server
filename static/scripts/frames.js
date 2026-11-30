// For frames inside iframes, links that target the parent browsing context need to be re-targeted to the topmost browsing context
// - This is to prevent links that intend to change the page URL from only changing the iframe URL
function updateLinks() {
	for (const link of document.querySelectorAll('[href^="/view-"][target],[href="/deadend"][target]')) {
		const href = link.getAttribute('href');
		if ((href.startsWith('/view-') || href == '/deadend') && link.target == '_parent' && window.parent.parent == window.top)
			link.target = '_top';
	}
}

document.addEventListener('DOMContentLoaded', updateLinks);