    window.LAB_CHECKS = [
        {
            description: 'TODO 1: header display: flex, background #2c3e50, color white',
            check: function() {
                try {
                    var header = document.querySelector('header');
                    if (!header) return { passed: false, message: 'No header element found' };
                    var cs = getComputedStyle(header);
                    var errors = [];
                    if (cs.display !== 'flex') {
                        errors.push('header display should be flex, got ' + cs.display);
                    }
                    if (cs.backgroundColor !== 'rgb(44, 62, 80)') {
                        errors.push('header background should be rgb(44, 62, 80), got ' + cs.backgroundColor);
                    }
                    if (cs.color !== 'rgb(255, 255, 255)') {
                        errors.push('header color should be white, got ' + cs.color);
                    }
                    if (cs.justifyContent !== 'space-between') {
                        errors.push('header justify-content should be space-between, got ' + cs.justifyContent);
                    }
                    if (cs.alignItems !== 'center') {
                        errors.push('header align-items should be center, got ' + cs.alignItems);
                    }
                    if (errors.length > 0) {
                        return { passed: false, message: errors.join('; ') };
                    }
                    return { passed: true, message: 'header flexbox layout is correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'TODO 2: nav display: flex with gap',
            check: function() {
                try {
                    var nav = document.querySelector('header nav, nav');
                    if (!nav) return { passed: false, message: 'No nav element found' };
                    var cs = getComputedStyle(nav);
                    var errors = [];
                    if (cs.display !== 'flex') {
                        errors.push('nav display should be flex, got ' + cs.display);
                    }
                    if (cs.gap !== '20px') {
                        errors.push('nav gap should be 20px, got ' + cs.gap);
                    }
                    if (errors.length > 0) {
                        return { passed: false, message: errors.join('; ') };
                    }
                    return { passed: true, message: 'nav flexbox layout is correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'TODO 3: .product-container display: flex, flex-wrap: wrap',
            check: function() {
                try {
                    var container = document.querySelector('.product-container');
                    if (!container) return { passed: false, message: 'No .product-container element found' };
                    var cs = getComputedStyle(container);
                    var errors = [];
                    if (cs.display !== 'flex') {
                        errors.push('.product-container display should be flex, got ' + cs.display);
                    }
                    if (cs.flexWrap !== 'wrap') {
                        errors.push('.product-container flex-wrap should be wrap, got ' + cs.flexWrap);
                    }
                    if (errors.length > 0) {
                        return { passed: false, message: errors.join('; ') };
                    }
                    return { passed: true, message: '.product-container flexbox is correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'TODO 4: .product-card display: flex, flex-direction: column',
            check: function() {
                try {
                    var card = document.querySelector('.product-card');
                    if (!card) return { passed: false, message: 'No .product-card element found' };
                    var cs = getComputedStyle(card);
                    var errors = [];
                    if (cs.display !== 'flex') {
                        errors.push('.product-card display should be flex, got ' + cs.display);
                    }
                    if (cs.flexDirection !== 'column') {
                        errors.push('.product-card flex-direction should be column, got ' + cs.flexDirection);
                    }
                    if (errors.length > 0) {
                        return { passed: false, message: errors.join('; ') };
                    }
                    return { passed: true, message: '.product-card flexbox is correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'TODO 5: .product-info flex-grow: 1, display: flex, flex-direction: column',
            check: function() {
                try {
                    var info = document.querySelector('.product-info');
                    if (!info) return { passed: false, message: 'No .product-info element found' };
                    var cs = getComputedStyle(info);
                    var errors = [];
                    if (cs.display !== 'flex') {
                        errors.push('.product-info display should be flex, got ' + cs.display);
                    }
                    if (cs.flexDirection !== 'column') {
                        errors.push('.product-info flex-direction should be column, got ' + cs.flexDirection);
                    }
                    if (cs.flexGrow !== '1') {
                        errors.push('.product-info flex-grow should be 1, got ' + cs.flexGrow);
                    }
                    if (errors.length > 0) {
                        return { passed: false, message: errors.join('; ') };
                    }
                    return { passed: true, message: '.product-info flexbox is correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'TODO 6: .price-section display: flex, justify-content: space-between, margin-top: auto',
            check: function() {
                try {
                    var section = document.querySelector('.price-section');
                    if (!section) return { passed: false, message: 'No .price-section element found' };
                    var cs = getComputedStyle(section);
                    var errors = [];
                    if (cs.display !== 'flex') {
                        errors.push('.price-section display should be flex, got ' + cs.display);
                    }
                    if (cs.justifyContent !== 'space-between') {
                        errors.push('.price-section justify-content should be space-between, got ' + cs.justifyContent);
                    }
                    if (errors.length > 0) {
                        return { passed: false, message: errors.join('; ') };
                    }
                    return { passed: true, message: '.price-section flexbox is correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'TODO 7: .filter-bar display: flex, background white, border-radius 8px',
            check: function() {
                try {
                    var bar = document.querySelector('.filter-bar');
                    if (!bar) return { passed: false, message: 'No .filter-bar element found' };
                    var cs = getComputedStyle(bar);
                    var errors = [];
                    if (cs.display !== 'flex') {
                        errors.push('.filter-bar display should be flex, got ' + cs.display);
                    }
                    if (cs.backgroundColor !== 'rgb(255, 255, 255)') {
                        errors.push('.filter-bar background should be white, got ' + cs.backgroundColor);
                    }
                    if (cs.borderRadius !== '8px') {
                        errors.push('.filter-bar border-radius should be 8px, got ' + cs.borderRadius);
                    }
                    if (errors.length > 0) {
                        return { passed: false, message: errors.join('; ') };
                    }
                    return { passed: true, message: '.filter-bar flexbox is correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'TODO 8: footer background #2c3e50, color white, text-align center',
            check: function() {
                try {
                    var footer = document.querySelector('footer');
                    if (!footer) return { passed: false, message: 'No footer element found' };
                    var cs = getComputedStyle(footer);
                    var errors = [];
                    if (cs.backgroundColor !== 'rgb(44, 62, 80)') {
                        errors.push('footer background should be rgb(44, 62, 80), got ' + cs.backgroundColor);
                    }
                    if (cs.color !== 'rgb(255, 255, 255)') {
                        errors.push('footer color should be white, got ' + cs.color);
                    }
                    if (cs.textAlign !== 'center') {
                        errors.push('footer text-align should be center, got ' + cs.textAlign);
                    }
                    if (errors.length > 0) {
                        return { passed: false, message: errors.join('; ') };
                    }
                    return { passed: true, message: 'footer styles are correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'TODO 9: .footer-content display: flex, justify-content: space-around, flex-wrap: wrap',
            check: function() {
                try {
                    var content = document.querySelector('.footer-content');
                    if (!content) return { passed: false, message: 'No .footer-content element found' };
                    var cs = getComputedStyle(content);
                    var errors = [];
                    if (cs.display !== 'flex') {
                        errors.push('.footer-content display should be flex, got ' + cs.display);
                    }
                    if (cs.justifyContent !== 'space-around') {
                        errors.push('.footer-content justify-content should be space-around, got ' + cs.justifyContent);
                    }
                    if (cs.flexWrap !== 'wrap') {
                        errors.push('.footer-content flex-wrap should be wrap, got ' + cs.flexWrap);
                    }
                    if (errors.length > 0) {
                        return { passed: false, message: errors.join('; ') };
                    }
                    return { passed: true, message: '.footer-content flexbox is correct' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        }
    ];
