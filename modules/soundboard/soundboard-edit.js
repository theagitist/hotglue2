/**
 *	modules/soundboard/soundboard-edit.js
 *	Editor: a page-menu toggle for "soundboard mode" (the page-soundboard flag on
 *	the page object). Registered through the public $.glue API so no core editor
 *	file is modified. Modeled on the background-scroll toggle in
 *	modules/page/page-edit.js and the attribute toggles in
 *	modules/webvideo/webvideo-edit.js.
 *
 *	This source code is licensed under the GNU General Public License.
 *	See the file COPYING for more details.
 */

// ponytail: upstream hotglue (ng-dev) has no jQuery: $ is only the $.glue namespace, so plain DOM here
document.addEventListener('DOMContentLoaded', function() {
	var elem = document.createElement('div');
	elem.id = 'glue-menu-page-soundboard';
	elem.style.width = elem.style.height = '32px';
	elem.title = 'Soundboard mode';
	var show = function(on) {
		elem.classList.toggle('glue-menu-enabled', on);
		elem.classList.toggle('glue-menu-disabled', !on);
	};

	// reflect the current state when the page menu opens
	elem.addEventListener('glue-menu-activate', function() {
		$.glue.backend({ method: 'glue.load_object', name: $.glue.page+'.page' }, function(data) {
			show(!!(data && data['page-soundboard']));
		});
	});

	// toggle + persist
	elem.addEventListener('click', function() {
		var on = !elem.classList.contains('glue-menu-enabled');
		show(on);
		if (on) $.glue.backend({ method: 'glue.update_object', name: $.glue.page+'.page', 'page-soundboard': '1' });
		else $.glue.backend({ method: 'glue.object_remove_attr', name: $.glue.page+'.page', attr: 'page-soundboard' });
	});

	$.glue.menu.register('page', elem);
});
