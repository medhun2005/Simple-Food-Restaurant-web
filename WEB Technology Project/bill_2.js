angular.module('billApp', [])
    .controller('BillController', function($scope, $location) {
        $scope.getPriceFromUrl = function() {
            const params = new URLSearchParams(window.location.search);
            return parseFloat(params.get('price')) || 0; 
        };
        $scope.generateBill = function() {
            const price = $scope.user.price;
            const quantity = $scope.user.quantity;
            const discount = $scope.user.discount;
            const totalBeforeDiscount = price * quantity;
            const discountAmount = (totalBeforeDiscount * discount) / 100;
            $scope.totalAmount = totalBeforeDiscount - discountAmount;
            $scope.billMessage = `Thank you, ${$scope.user.name}! Your bill has been generated.`;
        };
    });
