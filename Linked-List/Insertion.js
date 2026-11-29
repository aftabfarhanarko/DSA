class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

function insertionHead(head, data) {
  const newNode = new Node(data);
  newNode.next = head;
  return newNode;
}

function insertionTail(head, data) {
  const newNode = new Node(data);
  if (!head) return newNode;

  let current = head;
  while (current.next) {
    current = current.next;
  }
  current.next = newNode;
  return head;
}

let head = null;
head = insertionHead(head, "OKKK");
head = insertionHead(head, "Play");
head = insertionHead(head, "GOOO");
head = insertionTail(head, "Now");  

console.log(head);
