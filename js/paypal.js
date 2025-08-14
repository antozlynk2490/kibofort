document.addEventListener('DOMContentLoaded', function(){
    const paypalButtonsComponent = paypal.Buttons({
        createOrder: (data, actions) => {
            const [variant, price] = document.getElementById('variant').value.split('|');
            return actions.order.create({
                purchase_units: [{
                    amount: { value: price },
                    description: `KiboFort™ - Magic Fort Building Set — ${variant}`
                }]
            });
        },
        onApprove: (data, actions) => {
            return actions.order.capture().then(function(orderData) {
                window.location.href = 'thankyou.html';
            });
        }
    });
    paypalButtonsComponent.render('#paypal-button-container');
});
