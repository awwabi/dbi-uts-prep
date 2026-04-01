window.LAB_CHECKS = [
  {
    description: 'TODO 1: Complete the Wireless Mouse product card',
    check: function() {
      try {
        var divs = document.querySelectorAll('div');
        var passed = false;
        for (var i = 0; i < divs.length; i++) {
          var h3 = divs[i].querySelector('h3');
          if (h3 && h3.textContent.toLowerCase().includes('wireless mouse')) {
            var ps = divs[i].querySelectorAll('p');
            var hasPrice = false, hasDesc = false, hasStatus = false;
            for (var j = 0; j < ps.length; j++) {
              var t = ps[j].textContent.toLowerCase();
              if (t.includes('price')) hasPrice = true;
              if (t.includes('description') || (t.length > 20 && !t.includes('price') && !t.includes('status'))) hasDesc = true;
              if (t.includes('status')) hasStatus = true;
            }
            passed = hasPrice && hasDesc && hasStatus;
            break;
          }
        }
        return { passed: passed, message: passed ? 'Wireless Mouse product card is complete.' : 'Incomplete Wireless Mouse card. Add paragraphs for price, description, and status.' };
      } catch(e) { return { passed: false, message: 'Error checking Wireless Mouse card: ' + e.message }; }
    }
  },
  {
    description: 'TODO 1a: Add price paragraph for Wireless Mouse (Rp 350.000)',
    check: function() {
      try {
        var divs = document.querySelectorAll('div');
        var passed = false;
        for (var i = 0; i < divs.length; i++) {
          var h3 = divs[i].querySelector('h3');
          if (h3 && h3.textContent.toLowerCase().includes('wireless mouse')) {
            var ps = divs[i].querySelectorAll('p');
            for (var j = 0; j < ps.length; j++) {
              if (ps[j].textContent.toLowerCase().includes('price') && ps[j].textContent.includes('350')) {
                passed = true; break;
              }
            }
            break;
          }
        }
        return { passed: passed, message: passed ? 'Price paragraph for Wireless Mouse found.' : 'Missing price paragraph. Add <p>Price: Rp 350.000</p>.' };
      } catch(e) { return { passed: false, message: 'Error checking price: ' + e.message }; }
    }
  },
  {
    description: 'TODO 1c: Add status paragraph for Wireless Mouse',
    check: function() {
      try {
        var divs = document.querySelectorAll('div');
        var passed = false;
        for (var i = 0; i < divs.length; i++) {
          var h3 = divs[i].querySelector('h3');
          if (h3 && h3.textContent.toLowerCase().includes('wireless mouse')) {
            var ps = divs[i].querySelectorAll('p');
            for (var j = 0; j < ps.length; j++) {
              if (ps[j].textContent.toLowerCase().includes('status') && ps[j].textContent.toLowerCase().includes('stock')) {
                passed = true; break;
              }
            }
            break;
          }
        }
        return { passed: passed, message: passed ? 'Status paragraph for Wireless Mouse found.' : 'Missing status paragraph. Add <p>Status: In Stock</p>.' };
      } catch(e) { return { passed: false, message: 'Error checking status: ' + e.message }; }
    }
  },
  {
    description: 'TODO 2: Complete the Mechanical Keyboard product card',
    check: function() {
      try {
        var divs = document.querySelectorAll('div');
        var passed = false;
        for (var i = 0; i < divs.length; i++) {
          var h3 = divs[i].querySelector('h3');
          if (h3 && h3.textContent.toLowerCase().includes('mechanical keyboard')) {
            var ps = divs[i].querySelectorAll('p');
            var hasPrice = false, hasDesc = false, hasStatus = false;
            for (var j = 0; j < ps.length; j++) {
              var t = ps[j].textContent.toLowerCase();
              if (t.includes('price')) hasPrice = true;
              if (t.includes('rgb') || t.includes('mechanical') || t.includes('keyboard') || t.includes('backlit') || t.includes('switch')) hasDesc = true;
              if (t.includes('status') && (t.includes('sale') || t.includes('stock'))) hasStatus = true;
            }
            passed = hasPrice && hasDesc && hasStatus;
            break;
          }
        }
        return { passed: passed, message: passed ? 'Mechanical Keyboard product card is complete.' : 'Incomplete Mechanical Keyboard card. Add paragraphs for price (Rp 850.000), description (RGB backlit...), and status (On Sale!).' };
      } catch(e) { return { passed: false, message: 'Error checking Mechanical Keyboard card: ' + e.message }; }
    }
  },
  {
    description: 'TODO 2: Mechanical Keyboard price includes 850.000',
    check: function() {
      try {
        var divs = document.querySelectorAll('div');
        var passed = false;
        for (var i = 0; i < divs.length; i++) {
          var h3 = divs[i].querySelector('h3');
          if (h3 && h3.textContent.toLowerCase().includes('mechanical keyboard')) {
            var ps = divs[i].querySelectorAll('p');
            for (var j = 0; j < ps.length; j++) {
              if (ps[j].textContent.includes('850')) {
                passed = true; break;
              }
            }
            break;
          }
        }
        return { passed: passed, message: passed ? 'Price Rp 850.000 found for Mechanical Keyboard.' : 'Price should be Rp 850.000.' };
      } catch(e) { return { passed: false, message: 'Error checking keyboard price: ' + e.message }; }
    }
  },
  {
    description: 'TODO 2: Mechanical Keyboard status uses <strong> for "On Sale!"',
    check: function() {
      try {
        var divs = document.querySelectorAll('div');
        var passed = false;
        for (var i = 0; i < divs.length; i++) {
          var h3 = divs[i].querySelector('h3');
          if (h3 && h3.textContent.toLowerCase().includes('mechanical keyboard')) {
            var strongs = divs[i].querySelectorAll('strong');
            for (var j = 0; j < strongs.length; j++) {
              if (strongs[j].textContent.toLowerCase().includes('sale')) {
                passed = true; break;
              }
            }
            break;
          }
        }
        return { passed: passed, message: passed ? '<strong> used for "On Sale!" status.' : 'Use <strong> to emphasize "On Sale!" in the status paragraph.' };
      } catch(e) { return { passed: false, message: 'Error checking strong in status: ' + e.message }; }
    }
  },
  {
    description: 'TODO 3: Complete the USB-C Hub product card',
    check: function() {
      try {
        var divs = document.querySelectorAll('div');
        var passed = false;
        for (var i = 0; i < divs.length; i++) {
          var h3 = divs[i].querySelector('h3');
          if (h3 && h3.textContent.toLowerCase().includes('usb-c hub')) {
            var ps = divs[i].querySelectorAll('p');
            var hasPrice = false, hasDesc = false, hasStatus = false;
            for (var j = 0; j < ps.length; j++) {
              var t = ps[j].textContent.toLowerCase();
              if (t.includes('price')) hasPrice = true;
              if (t.includes('usb') || t.includes('hdmi') || t.includes('hub')) hasDesc = true;
              if (t.includes('status') && t.includes('stock')) hasStatus = true;
            }
            passed = hasPrice && hasDesc && hasStatus;
            break;
          }
        }
        return { passed: passed, message: passed ? 'USB-C Hub product card is complete.' : 'Incomplete USB-C Hub card. Add paragraphs for price (Rp 450.000), description, and status (In Stock).' };
      } catch(e) { return { passed: false, message: 'Error checking USB-C Hub card: ' + e.message }; }
    }
  },
  {
    description: 'TODO 4: Create a description list (dl) comparing static vs dynamic websites',
    check: function() {
      try {
        var dls = document.querySelectorAll('dl');
        var passed = false;
        for (var i = 0; i < dls.length; i++) {
          var dts = dls[i].querySelectorAll('dt');
          if (dts.length >= 3) {
            var text = dls[i].textContent.toLowerCase();
            if (text.includes('static') && text.includes('dynamic') && text.includes('html')) {
              passed = true; break;
            }
          }
        }
        return { passed: passed, message: passed ? 'Description list with static vs dynamic comparison found.' : 'Missing or incomplete dl. Create a <dl> with dt/dd pairs for Static Website, Dynamic Website, HTML, and JavaScript.' };
      } catch(e) { return { passed: false, message: 'Error checking dl: ' + e.message }; }
    }
  }
];
