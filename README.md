Checkboxrange
===============
Version 1.0.0

Copyright &copy; 2013-2018 Martijn van der Lee.
MIT Open Source license applies.

Checkboxrange lets you select a range of checkboxes with Shift or Alt.

## Plain JavaScript

Load `checkboxrange.js` and initialize a group with a selector, a DOM
element, or a collection of elements. A container includes its descendant
checkboxes. Initialize after the checkboxes are in the DOM.

```html
<script src="checkboxrange.js"></script>
<script>
    checkboxrange('#choices');
</script>
```

With CommonJS, `require('checkboxrange')` returns the same function.

Existing pages can load `jquery.checkboxrange.js` as a regular script tag. Keep
`checkboxrange.js` beside it. Use `checkboxrange.js` directly for async or defer loading.

## jQuery

Load jQuery before `checkboxrange.js` to register the existing plugin,
then call `$('#choices').checkboxrange()`. The call remains chainable. If jQuery
is loaded separately, call `checkboxrange.install(jQuery)` first.

## Selection

Click a checkbox to set the anchor. Shift-click another checkbox to set the
inclusive range to the clicked checkbox's new state. Alt-click flips the range
from the lower index up to, but excluding, the higher index. Shift takes
precedence when both modifiers are held.

Repeated initialization of the same group is ignored. Range updates modify
live checked state and preserve the form's reset defaults. The plugin has no
options or methods.