window.LAB_CHECKS = [
  {
    description: 'TODO 1: Create a basic table with Product Name and Price headers (th)',
    check: function() {
      try {
        var tables = document.querySelectorAll('table');
        if (tables.length < 1) return { passed: false, message: 'No tables found.' };
        var firstTable = tables[0];
        var ths = firstTable.querySelectorAll('th');
        var passed = ths.length >= 2;
        var thTexts = [];
        for (var i = 0; i < ths.length; i++) { thTexts.push(ths[i].textContent.trim().toLowerCase()); }
        if (passed) {
          passed = thTexts.some(function(t) { return t.includes('product'); }) && thTexts.some(function(t) { return t.includes('price'); });
        }
        return { passed: passed, message: passed ? 'Basic table with Product Name and Price headers found.' : 'Missing or incorrect basic table. Add <th> cells for Product Name and Price.' };
      } catch(e) { return { passed: false, message: 'Error checking basic table: ' + e.message }; }
    }
  },
  {
    description: 'TODO 2: Create a product table with thead and tbody (3 columns, 4 products)',
    check: function() {
      try {
        var tables = document.querySelectorAll('table');
        if (tables.length < 2) return { passed: false, message: 'Need at least 2 tables. Complete TODO 2 table.' };
        var table = tables[1];
        var thead = table.querySelector('thead');
        var tbody = table.querySelector('tbody');
        if (!thead || !tbody) return { passed: false, message: 'Missing <thead> or <tbody> in the second table.' };
        var ths = thead.querySelectorAll('th');
        if (ths.length < 3) return { passed: false, message: 'Expected 3 columns (Product Name, Category, Price). Found ' + ths.length + ' header cells.' };
        var trs = tbody.querySelectorAll('tr');
        if (trs.length < 4) return { passed: false, message: 'Expected 4 product rows. Found ' + trs.length + ' rows in tbody.' };
        return { passed: true, message: 'Product table with thead/tbody, 3 columns, and 4 rows found.' };
      } catch(e) { return { passed: false, message: 'Error checking product table: ' + e.message }; }
    }
  },
  {
    description: 'TODO 2: Table 2 contains correct product data',
    check: function() {
      try {
        var tables = document.querySelectorAll('table');
        if (tables.length < 2) return { passed: false, message: 'Not enough tables.' };
        var text = tables[1].textContent.toLowerCase();
        var hasMouse = text.includes('wireless mouse');
        var hasKeyboard = text.includes('mechanical keyboard');
        var hasHub = text.includes('usb-c hub');
        var hasMonitor = text.includes('monitor');
        var passed = hasMouse && hasKeyboard && hasHub && hasMonitor;
        return { passed: passed, message: passed ? 'All 4 products found in the table.' : 'Missing some products. Include Wireless Mouse, Mechanical Keyboard, USB-C Hub, and Monitor 27".' };
      } catch(e) { return { passed: false, message: 'Error checking product data: ' + e.message }; }
    }
  },
  {
    description: 'TODO 3: Create an extended table with 5 columns and 5 products',
    check: function() {
      try {
        var tables = document.querySelectorAll('table');
        if (tables.length < 3) return { passed: false, message: 'Need at least 3 tables. Complete TODO 3 table.' };
        var table = tables[2];
        var thead = table.querySelector('thead');
        var tbody = table.querySelector('tbody');
        if (!thead || !tbody) return { passed: false, message: 'Missing <thead> or <tbody> in the third table.' };
        var ths = thead.querySelectorAll('th');
        if (ths.length < 5) return { passed: false, message: 'Expected 5 columns (No., Product Name, Category, Price, Stock). Found ' + ths.length + ' header cells.' };
        var trs = tbody.querySelectorAll('tr');
        if (trs.length < 5) return { passed: false, message: 'Expected 5 product rows. Found ' + trs.length + ' rows in tbody.' };
        return { passed: true, message: 'Extended table with thead/tbody, 5 columns, and 5 rows found.' };
      } catch(e) { return { passed: false, message: 'Error checking extended table: ' + e.message }; }
    }
  },
  {
    description: 'TODO 3: Extended table contains Webcam HD product',
    check: function() {
      try {
        var tables = document.querySelectorAll('table');
        if (tables.length < 3) return { passed: false, message: 'Not enough tables.' };
        var text = tables[2].textContent.toLowerCase();
        var passed = text.includes('webcam');
        return { passed: passed, message: passed ? 'Webcam HD product found in extended table.' : 'Missing Webcam HD product in the extended table.' };
      } catch(e) { return { passed: false, message: 'Error checking webcam: ' + e.message }; }
    }
  }
];
