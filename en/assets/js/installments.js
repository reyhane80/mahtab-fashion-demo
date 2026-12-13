/* =========================================================================
   Installments
   - Shows the amount of each installment under the product price, in the
     cart, and as a payment method at checkout.
   - This is display only; to take real payments, connect this payment
     method to your installment provider.

   To turn installments off completely, set enabled to false.
   ========================================================================= */
var MAHTAB_INSTALLMENTS = {
  enabled: true,
  count: 4,          // number of installments
  minAmount: 50,     // smallest order total that shows installments ($)
  roundTo: 1,        // each installment is rounded up to this amount ($)
  daysBetween: 30    // days between installments
};
