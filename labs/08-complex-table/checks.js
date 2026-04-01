window.LAB_CHECKS = [
  {
    description: 'TODO 1: Product catalog table uses both rowspan AND colspan',
    check: function() {
      try {
        var tables = document.querySelectorAll('h2 + table');
        if (tables.length < 1) return { passed: false, message: 'Could not find the TODO 1 product catalog table' };
        var hasRowspan = tables[0].querySelector('[rowspan]');
        var hasColspan = tables[0].querySelector('[colspan]');
        if (!hasRowspan) return { passed: false, message: 'No elements with rowspan found in the catalog table' };
        if (!hasColspan) return { passed: false, message: 'No elements with colspan found in the catalog table' };
        return { passed: true, message: 'Table uses both rowspan and colspan' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 1: Main header row has grouped columns (Product Info colspan=2, Pricing & Stock colspan=2)',
    check: function() {
      try {
        var tables = document.querySelectorAll('h2 + table');
        if (tables.length < 1) return { passed: false, message: 'Could not find the TODO 1 product catalog table' };
        var firstRow = tables[0].querySelector('tr');
        if (!firstRow) return { passed: false, message: 'No rows found' };
        var ths = firstRow.querySelectorAll('th');
        var foundProductInfo = false, foundPricing = false, foundCategory = false;
        for (var i = 0; i < ths.length; i++) {
          var text = ths[i].textContent.trim().toLowerCase();
          var cs = ths[i].getAttribute('colspan');
          var rs = ths[i].getAttribute('rowspan');
          if ((text.indexOf('product') !== -1 || text.indexOf('info') !== -1) && cs === '2') foundProductInfo = true;
          if ((text.indexOf('pricing') !== -1 || text.indexOf('stock') !== -1) && cs === '2') foundPricing = true;
          if (text.indexOf('category') !== -1 && rs === '2') foundCategory = true;
        }
        var issues = [];
        if (!foundCategory) issues.push('Category header should have rowspan="2"');
        if (!foundProductInfo) issues.push('Product Info header should have colspan="2"');
        if (!foundPricing) issues.push('Pricing & Stock header should have colspan="2"');
        if (issues.length > 0) return { passed: false, message: issues.join('; ') };
        return { passed: true, message: 'Main header row has correct grouped columns and rowspan' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 1: Category cells use rowspan (Accessories=3, Audio=2, Displays=2)',
    check: function() {
      try {
        var tables = document.querySelectorAll('h2 + table');
        if (tables.length < 1) return { passed: false, message: 'Could not find the TODO 1 product catalog table' };
        var allTds = tables[0].querySelectorAll('td');
        var accessoriesOk = false, audioOk = false, displaysOk = false;
        for (var i = 0; i < allTds.length; i++) {
          var t = allTds[i].textContent.trim();
          var rs = allTds[i].getAttribute('rowspan');
          if (t === 'Accessories' && rs === '3') accessoriesOk = true;
          if (t === 'Audio' && rs === '2') audioOk = true;
          if (t === 'Displays' && rs === '2') displaysOk = true;
        }
        var issues = [];
        if (!accessoriesOk) issues.push('Accessories needs rowspan="3"');
        if (!audioOk) issues.push('Audio needs rowspan="2"');
        if (!displaysOk) issues.push('Displays needs rowspan="2"');
        if (issues.length > 0) return { passed: false, message: issues.join('; ') };
        return { passed: true, message: 'All category rowspan values are correct' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 1: Total row uses colspan to merge cells',
    check: function() {
      try {
        var tables = document.querySelectorAll('h2 + table');
        if (tables.length < 1) return { passed: false, message: 'Could not find the TODO 1 product catalog table' };
        var cells = tables[0].querySelectorAll('td[colspan]');
        if (cells.length === 0) return { passed: false, message: 'No td elements with colspan found' };
        var hasTotal = false;
        for (var i = 0; i < cells.length; i++) {
          if (cells[i].textContent.trim().toUpperCase().indexOf('TOTAL') !== -1) {
            hasTotal = true;
            break;
          }
        }
        if (!hasTotal) return { passed: false, message: 'Total row should use colspan to merge cells' };
        return { passed: true, message: 'Total row with colspan found' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 1: All 7 products are present in the catalog',
    check: function() {
      try {
        var tables = document.querySelectorAll('h2 + table');
        if (tables.length < 1) return { passed: false, message: 'Could not find the TODO 1 product catalog table' };
        var text = tables[0].textContent;
        var products = ['Wireless Mouse', 'USB-C Hub', 'Mousepad XL', 'Earbuds Pro', 'Bluetooth Speaker', 'Monitor 27" FHD', 'Monitor 32" 4K'];
        var missing = [];
        for (var i = 0; i < products.length; i++) {
          if (text.indexOf(products[i]) === -1) missing.push(products[i]);
        }
        if (missing.length > 0) return { passed: false, message: 'Missing products: ' + missing.join(', ') };
        return { passed: true, message: 'All 7 products are present' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 2: Class schedule table uses colspan and/or rowspan',
    check: function() {
      try {
        var allTables = document.querySelectorAll('table');
        var scheduleTable = null;
        for (var i = 0; i < allTables.length; i++) {
          var heading = allTables[i].previousElementSibling;
          if (heading && heading.tagName === 'H2' && heading.textContent.indexOf('Class Schedule') !== -1) {
            scheduleTable = allTables[i];
            break;
          }
        }
        if (!scheduleTable) return { passed: false, message: 'Could not find the TODO 2 class schedule table' };
        var hasColspan = scheduleTable.querySelector('[colspan]');
        var hasRowspan = scheduleTable.querySelector('[rowspan]');
        if (!hasColspan && !hasRowspan) return { passed: false, message: 'Class schedule should use colspan or rowspan' };
        return { passed: true, message: 'Class schedule uses colspan/rowspan' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 2: Class schedule has Math cells with rowspan="2"',
    check: function() {
      try {
        var allTables = document.querySelectorAll('table');
        var scheduleTable = null;
        for (var i = 0; i < allTables.length; i++) {
          var heading = allTables[i].previousElementSibling;
          if (heading && heading.tagName === 'H2' && heading.textContent.indexOf('Class Schedule') !== -1) {
            scheduleTable = allTables[i];
            break;
          }
        }
        if (!scheduleTable) return { passed: false, message: 'Could not find the class schedule table' };
        var cells = scheduleTable.querySelectorAll('td[rowspan="2"]');
        if (cells.length === 0) return { passed: false, message: 'No cells with rowspan="2" found for Math' };
        var foundMath = false;
        for (var j = 0; j < cells.length; j++) {
          if (cells[j].textContent.trim().indexOf('Math') !== -1) {
            foundMath = true;
            break;
          }
        }
        if (!foundMath) return { passed: false, message: 'Math cells should have rowspan="2"' };
        return { passed: true, message: 'Math cells have correct rowspan="2"' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  }
];
