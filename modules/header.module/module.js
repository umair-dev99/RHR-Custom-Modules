/**
 * Header module: Mega menu config and featured cards attach to menu items by **label**.
 * User must enter the exact top-level menu item label (e.g. "Solutions", "About Us")
 * in "Link to Menu Item" / "Show for Menu Item". Matching is case-insensitive in the template.
 */
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    var menuField = document.querySelector('[data-field="menu"] select, [name*="menu"]');
    if (menuField) {
      menuField.addEventListener('change', function() {
        var menuId = this.value;
        if (menuId) {
          console.info('RHR Header: Selected menu', menuId, '- Enter exact top-level item labels in Mega Menu Config / Featured Cards.');
        }
      });
    }
  });
})();
