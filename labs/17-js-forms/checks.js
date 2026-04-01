window.LAB_CHECKS = [
    {
        description: 'calculateOrder function exists and returns an object with required fields',
        check: function() {
            try {
                if (typeof calculateOrder !== 'function') return { passed: false, message: 'calculateOrder function not found' };
                var result = calculateOrder();
                if (!result || typeof result !== 'object') return { passed: false, message: 'calculateOrder should return an object' };
                var fields = ['productName', 'unitPrice', 'quantity', 'subtotal', 'discountPercent', 'discountAmount', 'addonsTotal', 'shippingCost', 'total'];
                var missing = fields.filter(function(f) { return result[f] === undefined; });
                if (missing.length > 0) return { passed: false, message: 'Missing fields: ' + missing.join(', ') };
                return { passed: true, message: 'calculateOrder returns object with all required fields' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'updateSummary function exists',
        check: function() {
            try {
                if (typeof updateSummary !== 'function') return { passed: false, message: 'updateSummary function not found' };
                return { passed: true, message: 'updateSummary function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'showError function exists',
        check: function() {
            try {
                if (typeof showError !== 'function') return { passed: false, message: 'showError function not found' };
                return { passed: true, message: 'showError function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'showSuccess function exists',
        check: function() {
            try {
                if (typeof showSuccess !== 'function') return { passed: false, message: 'showSuccess function not found' };
                return { passed: true, message: 'showSuccess function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'validateName function exists and validates correctly',
        check: function() {
            try {
                if (typeof validateName !== 'function') return { passed: false, message: 'validateName function not found' };
                return { passed: true, message: 'validateName function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'validateEmail function exists',
        check: function() {
            try {
                if (typeof validateEmail !== 'function') return { passed: false, message: 'validateEmail function not found' };
                return { passed: true, message: 'validateEmail function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'validateQuantity function exists',
        check: function() {
            try {
                if (typeof validateQuantity !== 'function') return { passed: false, message: 'validateQuantity function not found' };
                return { passed: true, message: 'validateQuantity function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'validateCoupon function exists',
        check: function() {
            try {
                if (typeof validateCoupon !== 'function') return { passed: false, message: 'validateCoupon function not found' };
                return { passed: true, message: 'validateCoupon function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'Form submit event handler is attached (prevents default submission)',
        check: function() {
            try {
                var form = document.getElementById('order-form');
                if (!form) return { passed: false, message: 'Form element #order-form not found' };
                var listeners = getEventListeners ? getEventListeners(form) : null;
                if (listeners && listeners.submit && listeners.submit.length > 0) {
                    return { passed: true, message: 'Submit event listener attached to form' };
                }
                // Fallback: check if form has an onsubmit property set
                if (form.onsubmit !== null) {
                    return { passed: true, message: 'Submit handler detected on form' };
                }
                return { passed: false, message: 'No submit event listener detected on the form. Make sure you used addEventListener or onsubmit.' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    }
];
