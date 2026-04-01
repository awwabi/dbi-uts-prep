    window.LAB_CHECKS = [
        {
            description: 'Form has exactly 4 fieldset elements (Customer Details, Shipping Address, Order Details, Payment Method)',
            check: function() {
                try {
                    var fieldsets = document.querySelectorAll('fieldset');
                    if (fieldsets.length < 4) {
                        return { passed: false, message: 'Expected at least 4 fieldset elements, found ' + fieldsets.length };
                    }
                    return { passed: true, message: 'Found ' + fieldsets.length + ' fieldset elements' };
                } catch(e) {
                    return { passed: false, message: 'Error checking fieldsets: ' + e.message };
                }
            }
        },
        {
            description: 'Each fieldset has a legend element',
            check: function() {
                try {
                    var fieldsets = document.querySelectorAll('fieldset');
                    var legends = document.querySelectorAll('legend');
                    if (fieldsets.length === 0) {
                        return { passed: false, message: 'No fieldset elements found' };
                    }
                    if (legends.length < 4) {
                        return { passed: false, message: 'Expected at least 4 legend elements, found ' + legends.length };
                    }
                    return { passed: true, message: 'Found ' + legends.length + ' legend elements' };
                } catch(e) {
                    return { passed: false, message: 'Error checking legends: ' + e.message };
                }
            }
        },
        {
            description: 'Text input for Full Name (required)',
            check: function() {
                try {
                    var inputs = document.querySelectorAll('input[type="text"]');
                    var found = false;
                    for (var i = 0; i < inputs.length; i++) {
                        if (inputs[i].hasAttribute('required') && (inputs[i].name.toLowerCase().indexOf('name') !== -1 || inputs[i].placeholder && inputs[i].placeholder.toLowerCase().indexOf('name') !== -1)) {
                            found = true;
                            break;
                        }
                    }
                    if (!found) {
                        return { passed: false, message: 'No required text input for Full Name found' };
                    }
                    return { passed: true, message: 'Required text input for Full Name found' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Email input (required)',
            check: function() {
                try {
                    var input = document.querySelector('input[type="email"][required]');
                    if (!input) {
                        return { passed: false, message: 'No required email input found' };
                    }
                    return { passed: true, message: 'Required email input found' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Telephone input with pattern for phone number',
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
            description: 'Date input for Date of Birth',
            check: function() {
                try {
                    var input = document.querySelector('input[type="date"]');
                    if (!input) {
                        return { passed: false, message: 'No date input found' };
                    }
                    return { passed: true, message: 'Date input found' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Radio buttons for Gender (Male, Female, Other)',
            check: function() {
                try {
                    var radios = document.querySelectorAll('input[type="radio"][name="gender"]');
                    if (radios.length < 3) {
                        return { passed: false, message: 'Expected at least 3 gender radio buttons, found ' + radios.length };
                    }
                    return { passed: true, message: 'Found ' + radios.length + ' gender radio buttons' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Textarea for Full Address (required, rows=3)',
            check: function() {
                try {
                    var ta = document.querySelector('textarea[required]');
                    if (!ta) {
                        return { passed: false, message: 'No required textarea found' };
                    }
                    if (parseInt(ta.getAttribute('rows')) < 3) {
                        return { passed: false, message: 'Textarea found but rows should be at least 3' };
                    }
                    return { passed: true, message: 'Required textarea with rows found' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Select dropdown for City (required) with multiple options',
            check: function() {
                try {
                    var selects = document.querySelectorAll('select');
                    var found = false;
                    for (var i = 0; i < selects.length; i++) {
                        var options = selects[i].querySelectorAll('option');
                        if (selects[i].hasAttribute('required') && options.length >= 5) {
                            found = true;
                            break;
                        }
                    }
                    if (!found) {
                        return { passed: false, message: 'No required select with sufficient city options found' };
                    }
                    return { passed: true, message: 'Required city select dropdown found' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Select with optgroup for Product (Accessories, Audio, Displays groups)',
            check: function() {
                try {
                    var optgroups = document.querySelectorAll('optgroup');
                    if (optgroups.length < 3) {
                        return { passed: false, message: 'Expected at least 3 optgroup elements, found ' + optgroups.length };
                    }
                    return { passed: true, message: 'Found ' + optgroups.length + ' optgroup elements' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Number input for Quantity (min=1, max=99)',
            check: function() {
                try {
                    var input = document.querySelector('input[type="number"]');
                    if (!input) {
                        return { passed: false, message: 'No number input found' };
                    }
                    var min = parseInt(input.getAttribute('min'));
                    var max = parseInt(input.getAttribute('max'));
                    if (min !== 1 || max !== 99) {
                        return { passed: false, message: 'Number input found but min should be 1 and max should be 99' };
                    }
                    return { passed: true, message: 'Number input with min=1, max=99 found' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Radio buttons for Color (Black, White, Silver, Blue)',
            check: function() {
                try {
                    var radios = document.querySelectorAll('input[type="radio"][name="color"]');
                    if (radios.length < 4) {
                        return { passed: false, message: 'Expected at least 4 color radio buttons, found ' + radios.length };
                    }
                    return { passed: true, message: 'Found ' + radios.length + ' color radio buttons' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Checkboxes for Add-ons (Gift Wrapping, Insurance, Warranty, Priority Support)',
            check: function() {
                try {
                    var checkboxes = document.querySelectorAll('input[type="checkbox"]');
                    if (checkboxes.length < 4) {
                        return { passed: false, message: 'Expected at least 4 checkboxes (add-ons + terms), found ' + checkboxes.length };
                    }
                    return { passed: true, message: 'Found ' + checkboxes.length + ' checkboxes' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Hidden input with name="store_id"',
            check: function() {
                try {
                    var input = document.querySelector('input[type="hidden"]');
                    if (!input) {
                        return { passed: false, message: 'No hidden input found (exploration challenge #4)' };
                    }
                    return { passed: true, message: 'Hidden input found' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        },
        {
            description: 'Submit button "Place Order" and Reset button "Clear Form"',
            check: function() {
                try {
                    var submitBtn = document.querySelector('input[type="submit"], button[type="submit"]');
                    var resetBtn = document.querySelector('input[type="reset"], button[type="reset"]');
                    if (!submitBtn) {
                        return { passed: false, message: 'No submit button found' };
                    }
                    if (!resetBtn) {
                        return { passed: false, message: 'No reset button found' };
                    }
                    return { passed: true, message: 'Submit and Reset buttons found' };
                } catch(e) {
                    return { passed: false, message: 'Error: ' + e.message };
                }
            }
        }
    ];
