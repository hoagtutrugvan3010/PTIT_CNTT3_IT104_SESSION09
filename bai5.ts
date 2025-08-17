class DataStore <T> {
    private data: T[] = [];

    add(item: T): void {
        this.data.push(item);
    }

    getAll(): T[] {
        return this.data;
    }

    remove(index: T): void {
        for (let i = 0; i < this.data.length; i++) {
            if (this.data[i] === index) {
                this.data.splice(i, 1);
                break;
            }
        }
    }
}