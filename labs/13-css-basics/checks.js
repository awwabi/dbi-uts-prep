    function hasHoverRule(selector, property) {
        var sheets = document.styleSheets;
        for (var i = 0; i < sheets.length; i++) {
            // Skip stylesheets injected by nav.js and correction.js
            try {
                var owner = sheets[i].ownerNode;
                if (owner && (owner.textContent.indexOf('ln-sidebar') !== -1 || owner.textContent.indexOf('lc-btn') !== -1)) {
                    continue;
                }
            } catch(e) {}
            try {
                var rules = sheets[i].cssRules || sheets[i].rules;
                for (var j = 0; j < rules.length; j++) {
                    if (rules[j].selectorText && rules[j].selectorText.indexOf(selector) !== -1 && rules[j].style[property]) {
                        return true;
                    }
                }
            } catch(e) {}
        }
        return false;
    }

    window.LAB_CHECKS = [
        {
            description: 'TODO 1: Body background color #f5f5f5 and font family Arial, sans-serif',
            check: function() {
                try {
                    var cs = getComputedStyle(document.body);
                    var bg = cs.backgroundColor;
                    var errors = [];
                    if (bg !== 'rgb(245, 245, 245)') {
                        errors.push('background-color should be rgb(245, 245, 245), got ' + bg);
                    }
                    var ff = cs.fontFamily.toLowerCase();
                    if (ff.indexOf('arial') === -1) {
                        errors.push('font-family should include Arial, got ' + cs.fontFamily);
                    }
                    if (errors.length > 0) {
                        return { passed: false, message: errors.join('; ') };
                    }
                    return { passed: true, message: 'Body background and font-family are correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'TODO 2: h1 color #2c3e50, text-align center, bottom border 3px solid #3498db, padding-bottom 10px',
            check: function() {
                try {
                    var h1 = document.querySelector('h1');
                    if (!h1) return { passed: false, message: 'No h1 element found' };
                    var cs = getComputedStyle(h1);
                    var errors = [];
                    if (cs.color !== 'rgb(44, 62, 80)') {
                        errors.push('h1 color should be rgb(44, 62, 80), got ' + cs.color);
                    }
                    if (cs.textAlign !== 'center') {
                        errors.push('h1 text-align should be center, got ' + cs.textAlign);
                    }
                    var borderBottom = cs.borderBottomWidth;
                    if (borderBottom !== '3px') {
                        errors.push('h1 border-bottom-width should be 3px, got ' + borderBottom);
                    }
                    var pb = cs.paddingBottom;
                    if (pb !== '10px') {
                        errors.push('h1 padding-bottom should be 10px, got ' + pb);
                    }
                    if (errors.length > 0) {
                        return { passed: false, message: errors.join('; ') };
                    }
                    return { passed: true, message: 'h1 styles are correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'TODO 3: h2 color #2980b9, border-left 4px solid #3498db, padding-left 10px',
            check: function() {
                try {
                    var h2 = document.querySelector('h2');
                    if (!h2) return { passed: false, message: 'No h2 element found' };
                    var cs = getComputedStyle(h2);
                    var errors = [];
                    if (cs.color !== 'rgb(41, 128, 185)') {
                        errors.push('h2 color should be rgb(41, 128, 185), got ' + cs.color);
                    }
                    var blw = cs.borderLeftWidth;
                    if (blw !== '4px') {
                        errors.push('h2 border-left-width should be 4px, got ' + blw);
                    }
                    var pl = cs.paddingLeft;
                    if (pl !== '10px') {
                        errors.push('h2 padding-left should be 10px, got ' + pl);
                    }
                    if (errors.length > 0) {
                        return { passed: false, message: errors.join('; ') };
                    }
                    return { passed: true, message: 'h2 styles are correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'TODO 4: .product-card background white, border 1px solid #ddd, border-radius 8px, padding 20px',
            check: function() {
                try {
                    var card = document.querySelector('.product-card');
                    if (!card) return { passed: false, message: 'No .product-card element found' };
                    var cs = getComputedStyle(card);
                    var errors = [];
                    if (cs.backgroundColor !== 'rgb(255, 255, 255)') {
                        errors.push('.product-card background should be white, got ' + cs.backgroundColor);
                    }
                    if (cs.borderRadius !== '8px') {
                        errors.push('.product-card border-radius should be 8px, got ' + cs.borderRadius);
                    }
                    if (cs.paddingTop !== '20px' || cs.paddingRight !== '20px') {
                        errors.push('.product-card padding should be 20px, got ' + cs.paddingTop + ' ' + cs.paddingRight);
                    }
                    if (errors.length > 0) {
                        return { passed: false, message: errors.join('; ') };
                    }
                    return { passed: true, message: '.product-card styles are correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'TODO 6: .price color #e74c3c, font-weight bold',
            check: function() {
                try {
                    var el = document.querySelector('.price');
                    if (!el) return { passed: false, message: 'No .price element found' };
                    var cs = getComputedStyle(el);
                    var errors = [];
                    if (cs.color !== 'rgb(231, 76, 60)') {
                        errors.push('.price color should be rgb(231, 76, 60), got ' + cs.color);
                    }
                    if (cs.fontWeight !== '700' && cs.fontWeight !== 'bold') {
                        errors.push('.price font-weight should be bold, got ' + cs.fontWeight);
                    }
                    if (errors.length > 0) {
                        return { passed: false, message: errors.join('; ') };
                    }
                    return { passed: true, message: '.price styles are correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'TODO 7: .old-price text-decoration line-through',
            check: function() {
                try {
                    var el = document.querySelector('.old-price');
                    if (!el) return { passed: false, message: 'No .old-price element found' };
                    var cs = getComputedStyle(el);
                    if (cs.textDecorationLine !== 'line-through') {
                        return { passed: false, message: '.old-price text-decoration should be line-through, got ' + cs.textDecorationLine };
                    }
                    return { passed: true, message: '.old-price text-decoration is correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'TODO 8: .badge background #e74c3c, color white',
            check: function() {
                try {
                    var el = document.querySelector('.badge');
                    if (!el) return { passed: false, message: 'No .badge element found' };
                    var cs = getComputedStyle(el);
                    var errors = [];
                    if (cs.backgroundColor !== 'rgb(231, 76, 60)') {
                        errors.push('.badge background should be rgb(231, 76, 60), got ' + cs.backgroundColor);
                    }
                    if (cs.color !== 'rgb(255, 255, 255)') {
                        errors.push('.badge color should be white, got ' + cs.color);
                    }
                    if (errors.length > 0) {
                        return { passed: false, message: errors.join('; ') };
                    }
                    return { passed: true, message: '.badge styles are correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'TODO 9: .stock-available color #27ae60',
            check: function() {
                try {
                    var el = document.querySelector('.stock-available');
                    if (!el) return { passed: false, message: 'No .stock-available element found' };
                    var cs = getComputedStyle(el);
                    if (cs.color !== 'rgb(39, 174, 96)') {
                        return { passed: false, message: '.stock-available color should be rgb(39, 174, 96), got ' + cs.color };
                    }
                    return { passed: true, message: '.stock-available color is correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'TODO 10: .stock-low color #f39c12, font-weight bold',
            check: function() {
                try {
                    var el = document.querySelector('.stock-low');
                    if (!el) return { passed: false, message: 'No .stock-low element found' };
                    var cs = getComputedStyle(el);
                    var errors = [];
                    if (cs.color !== 'rgb(243, 156, 18)') {
                        errors.push('.stock-low color should be rgb(243, 156, 18), got ' + cs.color);
                    }
                    if (cs.fontWeight !== '700' && cs.fontWeight !== 'bold') {
                        errors.push('.stock-low font-weight should be bold, got ' + cs.fontWeight);
                    }
                    if (errors.length > 0) {
                        return { passed: false, message: errors.join('; ') };
                    }
                    return { passed: true, message: '.stock-low styles are correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'TODO 11: .stock-out color #e74c3c, font-weight bold',
            check: function() {
                try {
                    var el = document.querySelector('.stock-out');
                    if (!el) return { passed: false, message: 'No .stock-out element found' };
                    var cs = getComputedStyle(el);
                    var errors = [];
                    if (cs.color !== 'rgb(231, 76, 60)') {
                        errors.push('.stock-out color should be rgb(231, 76, 60), got ' + cs.color);
                    }
                    if (cs.fontWeight !== '700' && cs.fontWeight !== 'bold') {
                        errors.push('.stock-out font-weight should be bold, got ' + cs.fontWeight);
                    }
                    if (errors.length > 0) {
                        return { passed: false, message: errors.join('; ') };
                    }
                    return { passed: true, message: '.stock-out styles are correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'TODO 12: table border-collapse collapse',
            check: function() {
                try {
                    var table = document.querySelector('table');
                    if (!table) return { passed: false, message: 'No table element found' };
                    var cs = getComputedStyle(table);
                    if (cs.borderCollapse !== 'collapse') {
                        return { passed: false, message: 'table border-collapse should be collapse, got ' + cs.borderCollapse };
                    }
                    return { passed: true, message: 'table border-collapse is correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'TODO 13: th background #2c3e50, color white',
            check: function() {
                try {
                    var th = document.querySelector('th');
                    if (!th) return { passed: false, message: 'No th element found' };
                    var cs = getComputedStyle(th);
                    var errors = [];
                    if (cs.backgroundColor !== 'rgb(44, 62, 80)') {
                        errors.push('th background should be rgb(44, 62, 80), got ' + cs.backgroundColor);
                    }
                    if (cs.color !== 'rgb(255, 255, 255)') {
                        errors.push('th color should be white, got ' + cs.color);
                    }
                    if (errors.length > 0) {
                        return { passed: false, message: errors.join('; ') };
                    }
                    return { passed: true, message: 'th styles are correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'TODO 14: td border-bottom 1px solid #ddd',
            check: function() {
                try {
                    var td = document.querySelector('td');
                    if (!td) return { passed: false, message: 'No td element found' };
                    var cs = getComputedStyle(td);
                    if (cs.borderBottomWidth !== '1px') {
                        return { passed: false, message: 'td border-bottom-width should be 1px, got ' + cs.borderBottomWidth };
                    }
                    return { passed: true, message: 'td border-bottom is correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'TODO 15: tr:hover rule with background color in stylesheet',
            check: function() {
                try {
                    if (hasHoverRule(':hover', 'backgroundColor')) {
                        return { passed: true, message: 'tr:hover rule with background found in stylesheet' };
                    }
                    return { passed: false, message: 'No tr:hover rule with background-color found in stylesheet' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        }
    ];
