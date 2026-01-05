class Node {
    constructor(value, next=null) {
        this.value = value;
        this.next = next;
    }
}

class LinkedList {
    constructor() {
        this.length = 0;
        this.headNode = null;
        this.tailNode = null;
    }

    append(value) {
        if (!this.headNode) {
            this.headNode = new Node(value);
            this.tailNode = this.headNode;
        } else {
            const newNode = new Node(value);
            this.tailNode.next = newNode;
            this.tailNode = newNode;
        }
        this.length ++;
    }

    prepend(value) {
        if (!this.headNode) {
            this.headNode = new Node(value);
            this.tailNode = this.headNode;
        } else {
            const newNode = new Node(value, this.headNode);
            this.headNode = newNode;
        }
        this.length ++;
    }

    size() {
        return this.length;
    }

    head() {
        if (!this.headNode) {
            return undefined;
        }
        return this.headNode.value;
    }

    tail() {
        if (!this.tailNode) {
            return undefined;
        }
        return this.tailNode.value;
    }

    at(index) {
        let node = this.headNode;
        for (let i=0; i<index; i++) {
            if (!node) {
                return undefined;
            }
            node = node.next;
        }
        if (!node) {
            return undefined;
        }
        return node.value;
    }

    pop() {
        const node = this.headNode;
        if (node) {
            this.headNode = node.next;
            this.length --;
            if (this.length === 0){
                this.tailNode = null;
            }
            return node.value;
        }
        return undefined;
    }

    contains(value) {
        let node = this.headNode;
        while (node) {
            if (node.value === value) {
                return true;
            }
            node = node.next;
        }
        return false;
    }

    findIndex(value) {
        let node = this.headNode;
        let id = 0;
        while (node) {
            if (node.value === value) {
                return id;
            }
            node = node.next;
            id ++;
        }
        return -1;
    }

    toString() {
        if (this.size() === 0) {
            return '';
        }
        const ans = [];
        let node = this.headNode;
        while (node) {
            ans.push(`( ${node.value} )`);
            node = node.next;
        }
        ans.push('null');
        return ans.join(' -> ');
    }
}

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(list.toString());