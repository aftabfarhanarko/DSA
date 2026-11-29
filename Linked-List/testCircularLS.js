class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class circular {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  append(data) {
    const newNode = new Node(data);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
      this.tail.next = this.head;
    }
    this.size++;
  }
  traverse() {
    if (!this.head) {
      console.log("List is empty!");
      return;
    }

    let current = this.head;
    let result = "";

    do {
      result += `[${current.data}] -> `;
      current = current.next;
    } while (current !== this.head);

    console.log(result + `(Back to Head: ${this.head.data})`);
  }
}

const cll = new circular();

cll.append("Player 1");
cll.append("Player 2");
cll.append("Player 3");
cll.append("Player 4");

cll.travers();

console.log(cll.tail.next.data);
