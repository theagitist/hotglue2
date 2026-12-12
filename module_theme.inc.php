<?php

/*
 *	module_theme.inc.php
 *	Telaris skin for the editor (modules/theme/theme-edit.css), as on Telaris0.
 *
 *	Licensed under the GNU General Public License. See the file COPYING.
 */

function theme_render_page_early($args)
{
	if (empty($args['edit'])) {
		return false;
	}
	// prio 9: after css/edit.css (5), so equal selectors here win
	html_add_css(base_url().'modules/theme/theme-edit.css', 9);
	return true;
}
