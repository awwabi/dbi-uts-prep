    window.LAB_CHECKS = [
        {
            description: 'Username input with required, minlength, maxlength, and pattern attributes',
            check: function() {
                try {
                    var input = document.querySelector('input[name="username"], input[placeholder*="Username" i], input[placeholder*="username"]');
                    if (!input) {
                        return { passed: false, message: 'No username input found' };
                    }
                    var missing = [];
                    if (!input.hasAttribute('required')) missing.push('required');
                    if (!input.hasAttribute('minlength')) missing.push('minlength');
                    if (!input.hasAttribute('maxlength')) missing.push('maxlength');
                    if (!input.hasAttribute('pattern')) missing.push('pattern');
                    if (missing.length > 0) {
                        return { passed: false, message: 'Username input missing: ' + missing.join(', ') };
                    }
                    return { passed: true, message: 'Username input has all required attributes' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Email input with required attribute',
            check: function() {
                try {
                    var input = document.querySelector('input[type="email"]');
                    if (!input) {
                        return { passed: false, message: 'No email input found' };
                    }
                    if (!input.hasAttribute('required')) {
                        return { passed: false, message: 'Email input missing required attribute' };
                    }
                    return { passed: true, message: 'Required email input found' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Password input with required and minlength=8',
            check: function() {
                try {
                    var input = document.querySelector('input[type="password"]');
                    if (!input) {
                        return { passed: false, message: 'No password input found' };
                    }
                    if (!input.hasAttribute('required')) {
                        return { passed: false, message: 'Password input missing required attribute' };
                    }
                    if (input.getAttribute('minlength') !== '8') {
                        return { passed: false, message: 'Password input minlength should be 8' };
                    }
                    return { passed: true, message: 'Password input with required and minlength=8 found' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Age number input with min=17, max=100',
            check: function() {
                try {
                    var inputs = document.querySelectorAll('input[type="number"]');
                    var found = false;
                    for (var i = 0; i < inputs.length; i++) {
                        if (parseInt(inputs[i].getAttribute('min')) === 17 && parseInt(inputs[i].getAttribute('max')) === 100) {
                            found = true;
                            break;
                        }
                    }
                    if (!found) {
                        return { passed: false, message: 'No number input with min=17 and max=100 found (Age)' };
                    }
                    return { passed: true, message: 'Age input with min=17, max=100 found' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Monthly Budget number input with min, max, and step=50000',
            check: function() {
                try {
                    var inputs = document.querySelectorAll('input[type="number"]');
                    var found = false;
                    for (var i = 0; i < inputs.length; i++) {
                        if (parseInt(inputs[i].getAttribute('step')) === 50000) {
                            found = true;
                            break;
                        }
                    }
                    if (!found) {
                        return { passed: false, message: 'No number input with step=50000 found (Budget)' };
                    }
                    return { passed: true, message: 'Budget input with step=50000 found' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Range input (slider) for Price Range Preference',
            check: function() {
                try {
                    var input = document.querySelector('input[type="range"]');
                    if (!input) {
                        return { passed: false, message: 'No range input found' };
                    }
                    return { passed: true, message: 'Range input found' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Date input with min="2026-04-01"',
            check: function() {
                try {
                    var input = document.querySelector('input[type="date"]');
                    if (!input) {
                        return { passed: false, message: 'No date input found' };
                    }
                    if (input.getAttribute('min') !== '2026-04-01') {
                        return { passed: false, message: 'Date input found but min should be "2026-04-01"' };
                    }
                    return { passed: true, message: 'Date input with min="2026-04-01" found' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Month input with min="2026-04"',
            check: function() {
                try {
                    var input = document.querySelector('input[type="month"]');
                    if (!input) {
                        return { passed: false, message: 'No month input found' };
                    }
                    return { passed: true, message: 'Month input found' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Phone input with pattern for Indonesian phone format',
            check: function() {
                try {
                    var input = document.querySelector('input[type="tel"]');
                    if (!input) {
                        return { passed: false, message: 'No tel input found' };
                    }
                    if (!input.hasAttribute('pattern')) {
                        return { passed: false, message: 'Tel input found but missing pattern attribute' };
                    }
                    return { passed: true, message: 'Tel input with pattern found' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Postal Code input with pattern for 5 digits',
            check: function() {
                try {
                    var inputs = document.querySelectorAll('input[type="text"]');
                    var found = false;
                    for (var i = 0; i < inputs.length; i++) {
                        var pattern = inputs[i].getAttribute('pattern');
                        if (pattern && pattern.indexOf('[0-9]{5}') !== -1) {
                            found = true;
                            break;
                        }
                    }
                    if (!found) {
                        return { passed: false, message: 'No text input with 5-digit postal code pattern found' };
                    }
                    return { passed: true, message: 'Postal Code input with pattern found' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'URL input for Website (optional, not required)',
            check: function() {
                try {
                    var input = document.querySelector('input[type="url"]');
                    if (!input) {
                        return { passed: false, message: 'No URL input found' };
                    }
                    return { passed: true, message: 'URL input found' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Referral Code input with pattern "[A-Z0-9]{6}" (optional)',
            check: function() {
                try {
                    var inputs = document.querySelectorAll('input[type="text"]');
                    var found = false;
                    for (var i = 0; i < inputs.length; i++) {
                        var pattern = inputs[i].getAttribute('pattern');
                        if (pattern && pattern.indexOf('[A-Z0-9]{6}') !== -1) {
                            found = true;
                            break;
                        }
                    }
                    if (!found) {
                        return { passed: false, message: 'No text input with referral code pattern found' };
                    }
                    return { passed: true, message: 'Referral Code input with pattern found' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Submit button and "Save as Draft" button with formnovalidate attribute',
            check: function() {
                try {
                    var buttons = document.querySelectorAll('button[type="submit"], input[type="submit"]');
                    var hasNoValidate = false;
                    for (var i = 0; i < buttons.length; i++) {
                        if (buttons[i].hasAttribute('formnovalidate')) {
                            hasNoValidate = true;
                            break;
                        }
                    }
                    if (buttons.length < 2) {
                        return { passed: false, message: 'Expected at least 2 submit buttons, found ' + buttons.length };
                    }
                    if (!hasNoValidate) {
                        return { passed: false, message: 'No button with formnovalidate attribute found' };
                    }
                    return { passed: true, message: 'Submit buttons with formnovalidate found' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        }
    ];
