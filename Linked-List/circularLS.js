class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

// Single Circular  Linklist

class CircularLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  //   Add List Data
  append(data) {
    const newNode = new Node(data);

    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      newNode.next = this.head;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
      this.tail.next = this.head;
    }

    this.size++;
  }

  travers() {
    if (!this.head) {
      console.log("List MT");
      return;
    }
    let current = this.head;
    let result = "";

    do {
      result += `${current.data} -> `;
      current = current.next;
    } while (current != this.head);

    console.log(result + `(Back to Head: ${this.head.data})`);
  }
}

const cll = new CircularLinkedList();

cll.append("Playyer 1");
cll.append("Playyer 2");
cll.append("Playyer 3");
cll.append("Playyer 4");
cll.append("Playyer 5");

cll.travers();

console.log("Taail Node", cll.tail.next.data);
