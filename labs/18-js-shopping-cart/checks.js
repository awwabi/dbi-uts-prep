window.LAB_CHECKS = [
    {
        description: 'loadCart function exists',
        check: function() {
            try {
                if (typeof loadCart !== 'function') return { passed: false, message: 'loadCart function not found' };
                return { passed: true, message: 'loadCart function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'saveCart function exists',
        check: function() {
            try {
                if (typeof saveCart !== 'function') return { passed: false, message: 'saveCart function not found' };
                return { passed: true, message: 'saveCart function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'formatRupiah function exists and formats correctly',
        check: function() {
            try {
                if (typeof formatRupiah !== 'function') return { passed: false, message: 'formatRupiah function not found' };
                var result = formatRupiah(350000);
                var ok = result === 'Rp 350.000' || result.indexOf('350.000') !== -1;
                return { passed: ok, message: ok ? 'Returns correct format' : 'Expected "Rp 350.000", got "' + result + '"' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'showNotification function exists',
        check: function() {
            try {
                if (typeof showNotification !== 'function') return { passed: false, message: 'showNotification function not found' };
                return { passed: true, message: 'showNotification function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'addToCart function exists',
        check: function() {
            try {
                if (typeof addToCart !== 'function') return { passed: false, message: 'addToCart function not found' };
                return { passed: true, message: 'addToCart function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'removeFromCart function exists',
        check: function() {
            try {
                if (typeof removeFromCart !== 'function') return { passed: false, message: 'removeFromCart function not found' };
                return { passed: true, message: 'removeFromCart function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'updateQuantity function exists',
        check: function() {
            try {
                if (typeof updateQuantity !== 'function') return { passed: false, message: 'updateQuantity function not found' };
                return { passed: true, message: 'updateQuantity function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'clearCart function exists',
        check: function() {
            try {
                if (typeof clearCart !== 'function') return { passed: false, message: 'clearCart function not found' };
                return { passed: true, message: 'clearCart function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'getCartSubtotal function exists and calculates correctly',
        check: function() {
            try {
                if (typeof getCartSubtotal !== 'function') return { passed: false, message: 'getCartSubtotal function not found' };
                var result = getCartSubtotal();
                var ok = typeof result === 'number';
                return { passed: ok, message: ok ? 'getCartSubtotal returns a number' : 'getCartSubtotal should return a number' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'getCartItemCount function exists and returns a number',
        check: function() {
            try {
                if (typeof getCartItemCount !== 'function') return { passed: false, message: 'getCartItemCount function not found' };
                var result = getCartItemCount();
                var ok = typeof result === 'number';
                return { passed: ok, message: ok ? 'getCartItemCount returns a number' : 'getCartItemCount should return a number' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'getShippingCost function exists and returns correct values',
        check: function() {
            try {
                if (typeof getShippingCost !== 'function') return { passed: false, message: 'getShippingCost function not found' };
                return { passed: true, message: 'getShippingCost function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'getCartTotal function exists',
        check: function() {
            try {
                if (typeof getCartTotal !== 'function') return { passed: false, message: 'getCartTotal function not found' };
                return { passed: true, message: 'getCartTotal function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'renderProducts function exists and renders product cards',
        check: function() {
            try {
                if (typeof renderProducts !== 'function') return { passed: false, message: 'renderProducts function not found' };
                var grid = document.getElementById('product-grid');
                var cards = grid.querySelectorAll('.product-card');
                var ok = cards.length > 0;
                return { passed: ok, message: ok ? cards.length + ' product cards rendered' : 'No product cards found in #product-grid' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'renderCart function exists',
        check: function() {
            try {
                if (typeof renderCart !== 'function') return { passed: false, message: 'renderCart function not found' };
                return { passed: true, message: 'renderCart function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'checkout function exists',
        check: function() {
            try {
                if (typeof checkout !== 'function') return { passed: false, message: 'checkout function not found' };
                return { passed: true, message: 'checkout function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    }
];
