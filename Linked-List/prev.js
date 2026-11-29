class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  isEmpty() {
    return this.size === 0;
  }

  add(data) {
    const newNode = new Node(data);

    if (this.isEmpty()) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }

    this.size++;
  }

  removeFirst() {
    if (this.isEmpty()) {
      console.log("List is already empty!");
      return null;
    }

    const removedData = this.head.data;
    this.head = this.head.next;
    this.size--;

    if (this.isEmpty()) {
      this.tail = null;
    }

    return removedData;
  }
}

const myList = new LinkedList();
console.log("List Prient :", myList.isEmpty()); // true
console.log("Size OF List in First : ", myList.size); // 0

myList.add("Dhaka");
myList.add("Chittagong");
myList.add("Sylhet");

console.log("2 & 3 List Add to Size : ", myList.size); // 3
console.log(
  "Head ও Tail add :",
  myList.head.data,
  "->",
  myList.head.next.data,
  "->",
  myList.tail.data,
);

myList.removeFirst();
myList.removeFirst();
console.log("Removed List To One Element : ", myList.size); // 2
console.log("New Head:", myList.head.data);
