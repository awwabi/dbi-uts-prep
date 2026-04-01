// Helper: find a table by its preceding h2 heading text
function findTableByHeading(headingText) {
  var allTables = document.querySelectorAll('table');
  for (var i = 0; i < allTables.length; i++) {
    var heading = allTables[i].previousElementSibling;
    if (heading && heading.tagName === 'H2' && heading.textContent.indexOf(headingText) !== -1) {
      return allTables[i];
    }
  }
  return null;
}

window.LAB_CHECKS = [
  {
    description: 'TODO 1: Two-level header table exists with th elements using colspan',
    check: function() {
      try {
        var table = findTableByHeading('Product Catalog');
        if (!table) return { passed: false, message: 'Could not find the TODO 1 table' };
        var ths = table.querySelectorAll('th[colspan]');
        if (ths.length === 0) return { passed: false, message: 'No th elements with colspan found in TODO 1 table' };
        return { passed: true, message: 'Found ' + ths.length + ' th elements with colspan' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 1: First header row has grouped columns (Product Info colspan=2, Pricing colspan=2)',
    check: function() {
      try {
        var table = findTableByHeading('Product Catalog');
        if (!table) return { passed: false, message: 'Could not find the TODO 1 table' };
        var firstRow = table.querySelector('tr');
        if (!firstRow) return { passed: false, message: 'No rows found in TODO 1 table' };
        var ths = firstRow.querySelectorAll('th[colspan]');
        var foundProductInfo = false, foundPricing = false;
        for (var i = 0; i < ths.length; i++) {
          var text = ths[i].textContent.trim().toLowerCase();
          var cs = ths[i].getAttribute('colspan');
          if ((text.indexOf('product') !== -1 || text.indexOf('info') !== -1) && cs === '2') foundProductInfo = true;
          if ((text.indexOf('pricing') !== -1 || text.indexOf('price') !== -1) && cs === '2') foundPricing = true;
        }
        if (!foundProductInfo && !foundPricing) return { passed: false, message: 'Expected grouped headers like "Product Info" (colspan=2) and "Pricing" (colspan=2)' };
        if (!foundProductInfo) return { passed: false, message: 'Missing "Product Info" header with colspan="2"' };
        if (!foundPricing) return { passed: false, message: 'Missing "Pricing" header with colspan="2"' };
        return { passed: true, message: 'Grouped column headers found with correct colspan' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 1: Table has at least 2 header rows (two-level structure)',
    check: function() {
      try {
        var table = findTableByHeading('Product Catalog');
        if (!table) return { passed: false, message: 'Could not find the TODO 1 table' };
        var rows = table.querySelectorAll('tr');
        if (rows.length < 2) return { passed: false, message: 'Table needs at least 2 rows' };
        // Verify BOTH the first AND second row contain th elements (true two-level header)
        var firstRowThs = rows[0].querySelectorAll('th');
        var secondRowThs = rows[1].querySelectorAll('th');
        if (firstRowThs.length === 0 || secondRowThs.length === 0) return { passed: false, message: 'Both header rows must contain <th> elements for a two-level structure' };
        return { passed: true, message: 'Two-level header structure found' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 1: All 3 products are present in the data rows',
    check: function() {
      try {
        var table = findTableByHeading('Product Catalog');
        if (!table) return { passed: false, message: 'Could not find the TODO 1 table' };
        var text = table.textContent;
        var products = ['Wireless Mouse', 'Mechanical Keyboard', 'Monitor 27"'];
        var missing = [];
        for (var i = 0; i < products.length; i++) {
          if (text.indexOf(products[i]) === -1) missing.push(products[i]);
        }
        if (missing.length > 0) return { passed: false, message: 'Missing products: ' + missing.join(', ') };
        return { passed: true, message: 'All 3 products are present' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 2: Monthly sales table has a Total row with colspan',
    check: function() {
      try {
        var salesTable = findTableByHeading('Monthly Sales');
        if (!salesTable) return { passed: false, message: 'Could not find the TODO 2 monthly sales table' };
        var cells = salesTable.querySelectorAll('td[colspan]');
        if (cells.length === 0) return { passed: false, message: 'No td elements with colspan found in sales table' };
        var hasTotal = false;
        for (var j = 0; j < cells.length; j++) {
          if (cells[j].textContent.trim().toUpperCase().indexOf('TOTAL') !== -1 && cells[j].getAttribute('colspan') === '2') {
            hasTotal = true;
            break;
          }
        }
        if (!hasTotal) return { passed: false, message: 'Total row should have a cell with colspan="2"' };
        return { passed: true, message: 'Total row with colspan="2" found' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 3: Customer orders table has grouped headers (Customer colspan=2, Order Details colspan=3)',
    check: function() {
      try {
        var ordersTable = findTableByHeading('Customer Orders');
        if (!ordersTable) return { passed: false, message: 'Could not find the TODO 3 customer orders table' };
        var ths = ordersTable.querySelectorAll('th[colspan]');
        var foundCustomer = false, foundOrderDetails = false;
        for (var j = 0; j < ths.length; j++) {
          var text = ths[j].textContent.trim().toLowerCase();
          var cs = ths[j].getAttribute('colspan');
          if ((text.indexOf('customer') !== -1) && cs === '2') foundCustomer = true;
          if ((text.indexOf('order detail') !== -1) && cs === '3') foundOrderDetails = true;
        }
        if (!foundCustomer) return { passed: false, message: 'Missing "Customer" header with colspan="2"' };
        if (!foundOrderDetails) return { passed: false, message: 'Missing "Order Details" header with colspan="3"' };
        return { passed: true, message: 'Grouped headers found with correct colspan values' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 3: All 3 orders are present in the table',
    check: function() {
      try {
        var ordersTable = findTableByHeading('Customer Orders');
        if (!ordersTable) return { passed: false, message: 'Could not find the TODO 3 customer orders table' };
        var text = ordersTable.textContent;
        var orders = ['#1001', '#1002', '#1003'];
        var missing = [];
        for (var j = 0; j < orders.length; j++) {
          if (text.indexOf(orders[j]) === -1) missing.push(orders[j]);
        }
        if (missing.length > 0) return { passed: false, message: 'Missing orders: ' + missing.join(', ') };
        return { passed: true, message: 'All 3 orders are present' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  }
];
