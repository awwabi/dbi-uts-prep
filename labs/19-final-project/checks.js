window.LAB_CHECKS = [
    {
        description: 'Semantic HTML: <header> element exists',
        check: function() {
            try {
                var header = document.querySelector('header');
                var ok = header !== null;
                return { passed: ok, message: ok ? '<header> element found' : 'No <header> element found in the page' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'Semantic HTML: <nav> element exists',
        check: function() {
            try {
                // Exclude nav injected by nav.js sidebar
                var navs = document.querySelectorAll('nav:not(.ln-nav)');
                var ok = navs.length > 0;
                return { passed: ok, message: ok ? '<nav> element found' : 'No <nav> element found in the page' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'Semantic HTML: <main> element exists',
        check: function() {
            try {
                var main = document.querySelector('main');
                var ok = main !== null;
                return { passed: ok, message: ok ? '<main> element found' : 'No <main> element found in the page' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'Semantic HTML: <footer> element exists',
        check: function() {
            try {
                var footer = document.querySelector('footer');
                var ok = footer !== null;
                return { passed: ok, message: ok ? '<footer> element found' : 'No <footer> element found in the page' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'At least one <table> element exists',
        check: function() {
            try {
                var table = document.querySelector('table');
                var ok = table !== null;
                return { passed: ok, message: ok ? '<table> element found' : 'No <table> element found in the page' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'Table has at least 3 data rows (<tr>)',
        check: function() {
            try {
                var table = document.querySelector('table');
                if (!table) return { passed: false, message: 'No <table> element found' };
                var rows = table.querySelectorAll('tbody tr, tr');
                // Exclude header rows
                var dataRows = [];
                rows.forEach(function(r) {
                    if (!r.querySelector('th') || r.querySelectorAll('td').length > 0) dataRows.push(r);
                });
                var ok = dataRows.length >= 3;
                return { passed: ok, message: ok ? dataRows.length + ' data rows found in table' : 'Only ' + dataRows.length + ' data rows, need at least 3' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'At least one <form> element exists',
        check: function() {
            try {
                var form = document.querySelector('form');
                var ok = form !== null;
                return { passed: ok, message: ok ? '<form> element found' : 'No <form> element found in the page' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'Form has multiple input types (at least 3 different types)',
        check: function() {
            try {
                var form = document.querySelector('form');
                if (!form) return { passed: false, message: 'No <form> element found' };
                var types = new Set();
                form.querySelectorAll('input, select, textarea').forEach(function(el) {
                    if (el.type) types.add(el.type.toLowerCase());
                    else if (el.tagName === 'SELECT') types.add('select');
                    else if (el.tagName === 'TEXTAREA') types.add('textarea');
                });
                // text and email are different types, also check for number, radio, checkbox, select
                var ok = types.size >= 3;
                return { passed: ok, message: ok ? types.size + ' different input types found: ' + Array.from(types).join(', ') : 'Only ' + types.size + ' input type(s) found, need at least 3' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'CSS styling: at least one <style> tag exists',
        check: function() {
            try {
                // Exclude styles injected by nav.js and correction.js
                var styles = document.querySelectorAll('style');
                var ok = false;
                for (var i = 0; i < styles.length; i++) {
                    var text = styles[i].textContent;
                    if (text.indexOf('ln-sidebar') === -1 && text.indexOf('lc-btn') === -1 && text.trim().length > 0) {
                        ok = true;
                        break;
                    }
                }
                return { passed: ok, message: ok ? '<style> tag with CSS found' : 'No <style> tag with content found' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'JavaScript: at least one <script> tag with custom code exists',
        check: function() {
            try {
                var scripts = document.querySelectorAll('script');
                var hasCustomJS = false;
                scripts.forEach(function(s) {
                    var text = s.textContent.trim()
                        .replace(/<!--[\s\S]*?-->/g, '')  // strip HTML comments
                        .replace(/\/\/.*$/gm, '')         // strip single-line JS comments
                        .trim();
                    // Exclude LAB_CHECKS and correction.js script tags
                    if (text.length > 0 && text.indexOf('LAB_CHECKS') === -1) {
                        hasCustomJS = true;
                    }
                });
                return { passed: hasCustomJS, message: hasCustomJS ? 'Custom JavaScript found' : 'No custom JavaScript found. Add a <script> tag with your code.' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    }
];
