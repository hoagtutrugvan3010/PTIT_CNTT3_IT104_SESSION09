var DataStore = /** @class */ (function () {
    function DataStore() {
        this.data = [];
    }
    DataStore.prototype.add = function (item) {
        this.data.push(item);
    };
    DataStore.prototype.getAll = function () {
        return this.data;
    };
    DataStore.prototype.remove = function (index) {
        for (var i = 0; i < this.data.length; i++) {
            if (this.data[i] === index) {
                this.data.splice(i, 1);
                break;
            }
        }
    };
    return DataStore;
}());
