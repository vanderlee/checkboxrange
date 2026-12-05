/*!
 * CheckboxRange
 *
 * Copyright (c) 2018 Martijn W. van der Lee
 * Licensed under the MIT.
 */
(function (root) {
    'use strict';

    var selector = 'input[type="checkbox"]';
    var groups = new WeakMap();

    function checkboxesIn(target) {
        var roots = typeof target === 'string' ? root.document.querySelectorAll(target) :
            target.nodeType ? [target] : target;
        var checkboxes = [];

        Array.prototype.forEach.call(roots, function (element) {
            if (element.matches && element.matches(selector)) {
                checkboxes.push(element);
            }
            if (element.querySelectorAll) {
                Array.prototype.push.apply(checkboxes, element.querySelectorAll(selector));
            }
        });

        return Array.from(new Set(checkboxes)).sort(function (left, right) {
            var position = left.compareDocumentPosition(right);
            if (position & 1) {
                return 0; // Disconnected nodes retain their input order.
            }
            return position & 4 ? -1 : 1;
        });
    }

    function bindGroup(checkboxes, bind) {
        if (!checkboxes.length) {
            return;
        }

        var first = checkboxes[0];
        var existing = groups.get(first) || [];
        if (existing.some(function (group) {
            return group.length === checkboxes.length && group.every(function (checkbox, index) {
                return checkbox === checkboxes[index];
            });
        })) {
            return;
        }

        var anchor = null;
        function click(event) {
            var index = checkboxes.indexOf(this);
            if (anchor === null || (!event.shiftKey && !event.altKey)) {
                anchor = index;
                return;
            }

            var start = Math.min(anchor, index);
            var end = Math.max(anchor, index);
            if (event.shiftKey) {
                var checked = this.checked;
                checkboxes.slice(start, end + 1).forEach(function (checkbox) {
                    checkbox.checked = checked;
                });
            } else {
                checkboxes.slice(start, end).forEach(function (checkbox) {
                    checkbox.checked = !checkbox.checked;
                });
            }
        }

        existing.push(checkboxes);
        groups.set(first, existing);
        checkboxes.forEach(function (checkbox) {
            bind(checkbox, click);
        });
    }

    function checkboxrange(target) {
        bindGroup(checkboxesIn(target), function (checkbox, click) {
            checkbox.addEventListener('click', click);
        });
    }

    checkboxrange.install = function ($) {
        $.fn.checkboxrange = function () {
            bindGroup(checkboxesIn(this), function (checkbox, click) {
                $(checkbox).bind('click', click);
            });
            return this;
        };
    };

    if (typeof module === 'object' && module.exports) {
        module.exports = checkboxrange;
    } else {
        root.checkboxrange = checkboxrange;
    }
    if (root.jQuery) {
        checkboxrange.install(root.jQuery);
    }
})(typeof window === 'undefined' ? globalThis : window);
