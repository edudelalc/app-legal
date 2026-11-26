/**
 * app-legal — mejoras opcionales de accesibilidad y UX.
 * Las páginas funcionan completamente sin este script.
 */
(function () {
	'use strict';

	document.documentElement.classList.add('js');

	var tocLinks = document.querySelectorAll('.toc a[href^="#"]');
	if (!tocLinks.length) {
		return;
	}

	tocLinks.forEach(function (link) {
		link.addEventListener('click', function () {
			var id = link.getAttribute('href').slice(1);
			var target = document.getElementById(id);
			if (target) {
				target.setAttribute('tabindex', '-1');
				target.focus({ preventScroll: true });
			}
		});
	});
})();
