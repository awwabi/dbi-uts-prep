window.LAB_CHECKS = [
  {
    description: 'TODO 1: Radio buttons for category selection exist with shared name="category"',
    check: function() {
      try {
        var radios = document.querySelectorAll('input[type="radio"][name="category"]');
        if (radios.length < 4) return { passed: false, message: 'Expected at least 4 category radio buttons, found ' + radios.length };
        return { passed: true, message: 'Found ' + radios.length + ' category radio buttons with shared name' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 1: Category radio buttons have correct values (accessories, audio, displays, storage)',
    check: function() {
      try {
        var radios = document.querySelectorAll('input[type="radio"][name="category"]');
        var values = [];
        for (var i = 0; i < radios.length; i++) {
          values.push(radios[i].getAttribute('value'));
        }
        var expected = ['accessories', 'audio', 'displays', 'storage'];
        var missing = [];
        for (var j = 0; j < expected.length; j++) {
          if (values.indexOf(expected[j]) === -1) missing.push(expected[j]);
        }
        if (missing.length > 0) return { passed: false, message: 'Missing radio values: ' + missing.join(', ') };
        return { passed: true, message: 'All category radio values are correct' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 2: Product dropdown (select) with options exists',
    check: function() {
      try {
        var selects = document.querySelectorAll('select[name="product"]');
        if (selects.length === 0) return { passed: false, message: 'No select with name="product" found' };
        var options = selects[0].querySelectorAll('option');
        if (options.length < 5) return { passed: false, message: 'Expected at least 5 product options (including default), found ' + options.length };
        return { passed: true, message: 'Product dropdown with ' + options.length + ' options found' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 2: Product dropdown has a disabled default/placeholder option',
    check: function() {
      try {
        var selects = document.querySelectorAll('select[name="product"]');
        if (selects.length === 0) return { passed: false, message: 'No product select found' };
        var firstOption = selects[0].querySelector('option');
        if (!firstOption) return { passed: false, message: 'No options in product select' };
        if (!firstOption.hasAttribute('disabled')) return { passed: false, message: 'First option should be disabled (placeholder)' };
        return { passed: true, message: 'Product dropdown has disabled placeholder option' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 3: Shipping radio buttons with shared name="shipping" exist',
    check: function() {
      try {
        var radios = document.querySelectorAll('input[type="radio"][name="shipping"]');
        if (radios.length < 3) return { passed: false, message: 'Expected at least 3 shipping radio buttons, found ' + radios.length };
        return { passed: true, message: 'Found ' + radios.length + ' shipping radio buttons' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 3: Shipping radio buttons have correct values (regular, express, sameday)',
    check: function() {
      try {
        var radios = document.querySelectorAll('input[type="radio"][name="shipping"]');
        var values = [];
        for (var i = 0; i < radios.length; i++) {
          values.push(radios[i].getAttribute('value'));
        }
        var expected = ['regular', 'express', 'sameday'];
        var missing = [];
        for (var j = 0; j < expected.length; j++) {
          if (values.indexOf(expected[j]) === -1) missing.push(expected[j]);
        }
        if (missing.length > 0) return { passed: false, message: 'Missing shipping values: ' + missing.join(', ') };
        return { passed: true, message: 'All shipping radio values are correct' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 4: Checkboxes exist with different names (gift_wrap, insurance, installation, warranty)',
    check: function() {
      try {
        var checkboxes = document.querySelectorAll('input[type="checkbox"]');
        if (checkboxes.length < 4) return { passed: false, message: 'Expected at least 4 checkboxes, found ' + checkboxes.length };
        var expected = ['gift_wrap', 'insurance', 'installation', 'warranty'];
        var names = [];
        for (var i = 0; i < checkboxes.length; i++) {
          names.push(checkboxes[i].getAttribute('name'));
        }
        var missing = [];
        for (var j = 0; j < expected.length; j++) {
          if (names.indexOf(expected[j]) === -1) missing.push(expected[j]);
        }
        if (missing.length > 0) return { passed: false, message: 'Missing checkbox names: ' + missing.join(', ') };
        return { passed: true, message: 'All 4 service checkboxes found with correct names' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 4: Each checkbox has a different name (not shared)',
    check: function() {
      try {
        var checkboxes = document.querySelectorAll('input[type="checkbox"]');
        if (checkboxes.length < 4) return { passed: false, message: 'Expected at least 4 checkboxes, found ' + checkboxes.length };
        var names = [];
        var hasDuplicate = false;
        for (var i = 0; i < checkboxes.length; i++) {
          var n = checkboxes[i].getAttribute('name');
          if (n && names.indexOf(n) !== -1) hasDuplicate = true;
          names.push(n);
        }
        if (hasDuplicate) return { passed: false, message: 'Checkboxes should have DIFFERENT names for multiple selections' };
        var uniqueNames = [];
        for (var j = 0; j < names.length; j++) {
          if (names[j] && uniqueNames.indexOf(names[j]) === -1) uniqueNames.push(names[j]);
        }
        return { passed: true, message: 'All ' + uniqueNames.length + ' checkboxes have unique names' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 5: Payment dropdown (select) with options exists',
    check: function() {
      try {
        var selects = document.querySelectorAll('select[name="payment"]');
        if (selects.length === 0) return { passed: false, message: 'No select with name="payment" found' };
        var options = selects[0].querySelectorAll('option');
        if (options.length < 6) return { passed: false, message: 'Expected at least 6 payment options, found ' + options.length };
        return { passed: true, message: 'Payment dropdown with ' + options.length + ' options found' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 5: Payment dropdown has optgroup elements for E-Wallet grouping',
    check: function() {
      try {
        var selects = document.querySelectorAll('select[name="payment"]');
        if (selects.length === 0) return { passed: false, message: 'No payment select found' };
        var optgroups = selects[0].querySelectorAll('optgroup');
        if (optgroups.length === 0) return { passed: false, message: 'No optgroup found in payment dropdown (use optgroup to group E-Wallet options)' };
        return { passed: true, message: 'Found ' + optgroups.length + ' optgroup element(s) in payment dropdown' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 6: Quantity number input with min/max/value exists',
    check: function() {
      try {
        var qtyInput = document.querySelector('input[name="quantity"]');
        if (!qtyInput) return { passed: false, message: 'No input with name="quantity" found' };
        if (qtyInput.getAttribute('type') !== 'number') return { passed: false, message: 'Quantity input should be type="number"' };
        if (qtyInput.getAttribute('min') !== '1') return { passed: false, message: 'Quantity input should have min="1"' };
        if (qtyInput.getAttribute('max') !== '100') return { passed: false, message: 'Quantity input should have max="100"' };
        return { passed: true, message: 'Quantity input with correct min/max found' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 9: City dropdown has options for Indonesian cities',
    check: function() {
      try {
        var citySelect = document.querySelector('select[name="city"]');
        if (!citySelect) return { passed: false, message: 'No select with name="city" found' };
        var options = citySelect.querySelectorAll('option');
        if (options.length < 6) return { passed: false, message: 'Expected at least 6 city options, found ' + options.length };
        var text = citySelect.textContent;
        var expectedCities = ['Jakarta', 'Bandung', 'Surabaya'];
        var missing = [];
        for (var i = 0; i < expectedCities.length; i++) {
          if (text.indexOf(expectedCities[i]) === -1) missing.push(expectedCities[i]);
        }
        if (missing.length > 0) return { passed: false, message: 'Missing cities: ' + missing.join(', ') };
        return { passed: true, message: 'City dropdown with ' + options.length + ' options found' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 10: Customer type radio buttons with name="customer_type"',
    check: function() {
      try {
        var radios = document.querySelectorAll('input[type="radio"][name="customer_type"]');
        if (radios.length < 2) return { passed: false, message: 'Expected at least 2 customer type radio buttons, found ' + radios.length };
        var text = '';
        var form = document.querySelector('form');
        if (form) text = form.textContent;
        var hasPersonal = text.indexOf('Personal') !== -1;
        var hasBusiness = text.indexOf('Business') !== -1;
        if (!hasPersonal || !hasBusiness) return { passed: false, message: 'Customer type should include Personal and Business options' };
        return { passed: true, message: 'Customer type radio buttons found' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 11: Submit and Reset buttons exist',
    check: function() {
      try {
        var submitBtn = document.querySelector('button[type="submit"], input[type="submit"]');
        var resetBtn = document.querySelector('button[type="reset"], input[type="reset"]');
        if (!submitBtn) return { passed: false, message: 'No submit button found' };
        if (!resetBtn) return { passed: false, message: 'No reset button found' };
        return { passed: true, message: 'Both Submit and Reset buttons found' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  }
];
