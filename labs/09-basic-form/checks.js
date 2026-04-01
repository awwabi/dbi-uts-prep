window.LAB_CHECKS = [
  {
    description: 'TODO 1: Form element exists with method="get"',
    check: function() {
      try {
        var form = document.querySelector('form');
        if (!form) return { passed: false, message: 'No form element found' };
        if (form.getAttribute('method') !== 'get') return { passed: false, message: 'Form must have method="get"' };
        return { passed: true, message: 'Form with method="get" found' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 2: Label elements with for attributes are present',
    check: function() {
      try {
        var labels = document.querySelectorAll('label[for]');
        if (labels.length < 3) return { passed: false, message: 'Expected at least 3 labels with for attributes, found ' + labels.length };
        return { passed: true, message: 'Found ' + labels.length + ' labels with for attributes' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 2: Product Name input is text type with placeholder and required',
    check: function() {
      try {
        var inputs = document.querySelectorAll('input[type="text"]');
        var found = false;
        for (var i = 0; i < inputs.length; i++) {
          var id = (inputs[i].id || '').toLowerCase();
          var name = (inputs[i].name || '').toLowerCase();
          var label = inputs[i].previousElementSibling;
          if (id.indexOf('product') !== -1 || name.indexOf('product') !== -1 || name.indexOf('name') !== -1 || (label && label.tagName === 'LABEL' && label.textContent.toLowerCase().indexOf('product') !== -1)) {
            if (inputs[i].hasAttribute('placeholder') && inputs[i].hasAttribute('required')) {
              found = true;
              break;
            }
          }
        }
        if (!found) return { passed: false, message: 'Product Name input should be type="text" with placeholder and required' };
        return { passed: true, message: 'Product Name text input has placeholder and required' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 4 & 5: Number inputs exist for Price and Stock',
    check: function() {
      try {
        var numberInputs = document.querySelectorAll('input[type="number"]');
        if (numberInputs.length < 2) return { passed: false, message: 'Expected at least 2 number inputs, found ' + numberInputs.length };
        return { passed: true, message: 'Found ' + numberInputs.length + ' number inputs' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 4 & 5: Number inputs have min="0" and required attributes',
    check: function() {
      try {
        var numberInputs = document.querySelectorAll('input[type="number"]');
        if (numberInputs.length < 2) return { passed: false, message: 'Expected at least 2 number inputs, found ' + numberInputs.length };
        var allOk = true;
        for (var i = 0; i < numberInputs.length; i++) {
          if (!numberInputs[i].hasAttribute('min') || numberInputs[i].getAttribute('min') !== '0') {
            allOk = false;
          }
          if (!numberInputs[i].hasAttribute('required')) {
            allOk = false;
          }
        }
        if (!allOk) return { passed: false, message: 'Number inputs should have min="0" and be required' };
        return { passed: true, message: 'Number inputs have min="0" and required' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 6: Textarea element exists with placeholder and required',
    check: function() {
      try {
        var textarea = document.querySelector('textarea');
        if (!textarea) return { passed: false, message: 'No textarea element found' };
        if (!textarea.hasAttribute('placeholder')) return { passed: false, message: 'Textarea must have a placeholder attribute' };
        if (!textarea.hasAttribute('required')) return { passed: false, message: 'Textarea must be required' };
        return { passed: true, message: 'Textarea with placeholder and required found' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 7: Input with pattern attribute exists',
    check: function() {
      try {
        var patternInput = document.querySelector('input[pattern]');
        if (!patternInput) return { passed: false, message: 'No input with pattern attribute found (needed for Product Code/SKU)' };
        var pattern = patternInput.getAttribute('pattern');
        if (!pattern) return { passed: false, message: 'Pattern attribute is empty' };
        return { passed: true, message: 'Input with pattern="' + pattern + '" found' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 8: Email input exists and is required',
    check: function() {
      try {
        var emailInput = document.querySelector('input[type="email"]');
        if (!emailInput) return { passed: false, message: 'No email input found' };
        if (!emailInput.hasAttribute('required')) return { passed: false, message: 'Email input must be required' };
        return { passed: true, message: 'Email input with required found' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 9: Submit button exists with type="submit"',
    check: function() {
      try {
        var submitBtn = document.querySelector('button[type="submit"], input[type="submit"]');
        if (!submitBtn) return { passed: false, message: 'No submit button found' };
        return { passed: true, message: 'Submit button found' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 10: Reset button exists with type="reset"',
    check: function() {
      try {
        var resetBtn = document.querySelector('button[type="reset"], input[type="reset"]');
        if (!resetBtn) return { passed: false, message: 'No reset button found' };
        return { passed: true, message: 'Reset button found' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'Form has multiple inputs with placeholder attributes',
    check: function() {
      try {
        var placeholders = document.querySelectorAll('input[placeholder], textarea[placeholder]');
        if (placeholders.length < 4) return { passed: false, message: 'Expected at least 4 inputs/textareas with placeholder, found ' + placeholders.length };
        return { passed: true, message: 'Found ' + placeholders.length + ' elements with placeholder' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'Form has multiple required fields',
    check: function() {
      try {
        var required = document.querySelectorAll('input[required], textarea[required], select[required]');
        if (required.length < 4) return { passed: false, message: 'Expected at least 4 required fields, found ' + required.length };
        return { passed: true, message: 'Found ' + required.length + ' required fields' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  }
];
